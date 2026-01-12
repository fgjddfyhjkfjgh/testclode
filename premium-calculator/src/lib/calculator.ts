import {
  PropertyInfo,
  HouseholdInfo,
  WorkItem,
  WorkType,
  RegionalResult,
  PrimeDetail,
  GrdPrime,
  FinancialSummary,
  PrimeCalculation,
  WORK_TYPE_LABELS,
  WORK_UNITS,
  FlandersIncomeCategory,
  BrusselsIncomeCategory,
} from '@/types';

import {
  FLANDERS_BAREMES,
  WALLONIA_BAREMES,
  BRUSSELS_BAREMES,
  GRD_BAREMES,
  WALLONIA_INCOME_THRESHOLD,
  WALLONIA_CHILD_DEDUCTION,
  BRUSSELS_MAX_PER_UNIT,
  BRUSSELS_GROUPING_BONUS,
  OFFICIAL_PORTALS,
  BAREMES_VALID_UNTIL,
  DEFAULT_COSTS,
} from '@/data/baremes';

import { generateId, calculateWalloniaIncomeThreshold, isBuildingOver10Years } from './utils';

/**
 * Calcule les primes Flandre - Mijn VerbouwPremie
 */
function calculateFlandersPrimes(
  works: WorkItem[],
  incomeCategory: FlandersIncomeCategory,
  totalEstimatedCost: number
): RegionalResult {
  const details: PrimeDetail[] = [];
  const conditions: string[] = [];
  const warnings: string[] = [];

  let totalAmount = 0;

  for (const work of works) {
    const baremes = FLANDERS_BAREMES[work.type];
    if (!baremes) continue;

    const unitAmount = baremes[incomeCategory];
    const rawTotal = unitAmount * work.quantity;

    details.push({
      workType: work.type,
      workLabel: WORK_TYPE_LABELS[work.type],
      quantity: work.quantity,
      unit: WORK_UNITS[work.type],
      unitAmount,
      totalAmount: rawTotal,
      conditions: [],
    });

    totalAmount += rawTotal;
  }

  // Règle: Cumul possible jusqu'à 50% du coût total des travaux
  const maxPrime = totalEstimatedCost * 0.5;
  if (totalAmount > maxPrime) {
    const adjustment = totalAmount - maxPrime;
    totalAmount = maxPrime;
    warnings.push(`Prime plafonnée à 50% du coût total des travaux (-${Math.round(adjustment)}€)`);
  }

  // Conditions générales
  conditions.push('Bâtiment situé en Flandre');
  conditions.push('Travaux réalisés par un entrepreneur enregistré');

  // Avertissement pour catégories 1-2 à partir de mars 2026
  if (incomeCategory <= 2) {
    const hasInsulationOrGlazing = works.some(w =>
      ['roof_insulation', 'wall_insulation_interior', 'wall_insulation_exterior', 'floor_insulation', 'windows_replacement', 'double_to_triple_glazing'].includes(w.type)
    );
    if (hasInsulationOrGlazing) {
      warnings.push('À partir de mars 2026, les catégories 1-2 n\'auront plus accès aux primes isolation/vitrage');
    }
  }

  return {
    region: 'FL',
    programName: 'Mijn VerbouwPremie',
    totalAmount: Math.round(totalAmount),
    details,
    conditions,
    warnings,
    sourceUrl: OFFICIAL_PORTALS.FL.url,
    validUntil: BAREMES_VALID_UNTIL,
    isActive: true,
  };
}

/**
 * Calcule les primes Wallonie - Primes Habitation
 */
function calculateWalloniaPrimes(
  works: WorkItem[],
  household: HouseholdInfo,
  totalEstimatedCost: number
): RegionalResult {
  const details: PrimeDetail[] = [];
  const conditions: string[] = [];
  const warnings: string[] = [];

  let totalAmount = 0;
  let auditRequired = false;

  // Vérifier éligibilité revenus
  const incomeThreshold = calculateWalloniaIncomeThreshold(
    WALLONIA_INCOME_THRESHOLD,
    WALLONIA_CHILD_DEDUCTION,
    household.dependentChildren
  );

  if (household.annualIncome && household.annualIncome > incomeThreshold) {
    warnings.push(`Revenus supérieurs au plafond de ${incomeThreshold.toLocaleString('fr-BE')}€`);
    return {
      region: 'WL',
      programName: 'Primes Habitation',
      totalAmount: 0,
      details: [],
      conditions: ['Revenus inférieurs au plafond requis'],
      warnings,
      sourceUrl: OFFICIAL_PORTALS.WL.url,
      validUntil: BAREMES_VALID_UNTIL,
      isActive: true,
    };
  }

  for (const work of works) {
    const baremeData = WALLONIA_BAREMES[work.type];
    if (!baremeData) continue;

    // Utiliser la moyenne des montants min/max comme estimation
    const unitAmount = (baremeData.baseMin + baremeData.baseMax) / 2;
    const workCost = work.estimatedCost || (DEFAULT_COSTS[work.type] * work.quantity);
    const maxFromCost = workCost * (baremeData.maxPercentage / 100);
    const rawTotal = unitAmount * work.quantity;
    const finalAmount = Math.min(rawTotal, maxFromCost);

    if (baremeData.auditRequired) {
      auditRequired = true;
    }

    details.push({
      workType: work.type,
      workLabel: WORK_TYPE_LABELS[work.type],
      quantity: work.quantity,
      unit: WORK_UNITS[work.type],
      unitAmount,
      totalAmount: Math.round(finalAmount),
      maxAmount: Math.round(maxFromCost),
      conditions: baremeData.auditRequired ? ['Audit Logement requis'] : [],
    });

    totalAmount += finalAmount;
  }

  // Conditions générales
  conditions.push('Bâtiment situé en Wallonie');
  conditions.push(`Revenus inférieurs à ${incomeThreshold.toLocaleString('fr-BE')}€`);

  if (auditRequired) {
    conditions.push('Audit Logement obligatoire (sauf toiture/grenier)');
    warnings.push('Coût de l\'audit : environ 800-1.200€ (partiellement primé)');
  }

  warnings.push('Délai de traitement actuel : 1-2 ans');
  warnings.push('Régime temporaire (-60% vs barèmes antérieurs)');

  return {
    region: 'WL',
    programName: 'Primes Habitation',
    totalAmount: Math.round(totalAmount),
    details,
    conditions,
    warnings,
    sourceUrl: OFFICIAL_PORTALS.WL.url,
    validUntil: BAREMES_VALID_UNTIL,
    isActive: true,
  };
}

/**
 * Calcule les primes Bruxelles - Renolution
 */
function calculateBrusselsPrimes(
  works: WorkItem[],
  incomeCategory: BrusselsIncomeCategory,
  property: PropertyInfo
): RegionalResult {
  const details: PrimeDetail[] = [];
  const conditions: string[] = [];
  const warnings: string[] = [];

  let totalAmount = 0;

  // Avertissement majeur: programme suspendu
  warnings.push('⚠️ Les primes Renolution sont actuellement suspendues (absence de gouvernement régional)');
  warnings.push('Les montants affichés sont indicatifs et basés sur les derniers barèmes connus');
  warnings.push('50 millions € dus pour travaux 2024');

  // Vérifier condition bâtiment +10 ans
  if (!isBuildingOver10Years(property.constructionPeriod)) {
    warnings.push('Bâtiment de moins de 10 ans : non éligible');
    return {
      region: 'BXL',
      programName: 'Renolution',
      totalAmount: 0,
      details: [],
      conditions: ['Bâtiment de +10 ans requis'],
      warnings,
      sourceUrl: OFFICIAL_PORTALS.BXL.url,
      validUntil: BAREMES_VALID_UNTIL,
      isActive: false,
    };
  }

  for (const work of works) {
    const baremeData = BRUSSELS_BAREMES[work.type];
    if (!baremeData) continue;

    let multiplier = 1;
    if (incomeCategory === 'low') {
      multiplier = baremeData.lowIncomeMultiplier;
    } else if (incomeCategory === 'high') {
      multiplier = baremeData.highIncomeMultiplier;
    }

    const unitAmount = Math.round(baremeData.base * multiplier);
    const rawTotal = unitAmount * work.quantity;

    details.push({
      workType: work.type,
      workLabel: WORK_TYPE_LABELS[work.type],
      quantity: work.quantity,
      unit: WORK_UNITS[work.type],
      unitAmount,
      totalAmount: rawTotal,
      conditions: [],
    });

    totalAmount += rawTotal;
  }

  // Bonus regroupement travaux (si >1 type de travaux)
  if (works.length > 1) {
    const bonus = totalAmount * BRUSSELS_GROUPING_BONUS;
    totalAmount += bonus;
    conditions.push(`Bonus regroupement travaux (+10%): +${Math.round(bonus)}€`);
  }

  // Plafond par logement
  if (totalAmount > BRUSSELS_MAX_PER_UNIT) {
    totalAmount = BRUSSELS_MAX_PER_UNIT;
    warnings.push(`Prime plafonnée à ${BRUSSELS_MAX_PER_UNIT.toLocaleString('fr-BE')}€ par logement`);
  }

  // Conditions générales
  conditions.push('Bâtiment situé à Bruxelles');
  conditions.push('Bâtiment de +10 ans');

  return {
    region: 'BXL',
    programName: 'Renolution',
    totalAmount: Math.round(totalAmount),
    details,
    conditions,
    warnings,
    sourceUrl: OFFICIAL_PORTALS.BXL.url,
    validUntil: BAREMES_VALID_UNTIL,
    isActive: false, // Suspendu
  };
}

/**
 * Calcule les primes GRD applicables
 */
function calculateGrdPrimes(works: WorkItem[], region: 'FL' | 'WL' | 'BXL'): GrdPrime[] {
  const primes: GrdPrime[] = [];

  for (const work of works) {
    const applicableBaremes = GRD_BAREMES.filter(
      b => b.workType === work.type && b.regions.includes(region)
    );

    for (const bareme of applicableBaremes) {
      // Utiliser la moyenne min/max
      const amount = Math.round((bareme.minAmount + bareme.maxAmount) / 2);

      primes.push({
        grdName: bareme.grdName,
        workType: work.type,
        amount,
        conditions: ['Demande à faire directement auprès du GRD'],
      });
    }
  }

  return primes;
}

/**
 * Calcule le résumé financier
 */
function calculateSummary(
  works: WorkItem[],
  regionalResult: RegionalResult,
  grdPrimes: GrdPrime[]
): FinancialSummary {
  // Calculer le coût total estimé
  let totalEstimatedCost = 0;
  for (const work of works) {
    if (work.estimatedCost) {
      totalEstimatedCost += work.estimatedCost;
    } else {
      totalEstimatedCost += DEFAULT_COSTS[work.type] * work.quantity;
    }
  }

  const vatRate = 0.06; // 6% TVA rénovation
  const vatAmount = totalEstimatedCost * vatRate;
  const totalWithVat = totalEstimatedCost + vatAmount;

  const totalRegionalPrimes = regionalResult.totalAmount;
  const totalGrdPrimes = grdPrimes.reduce((sum, p) => sum + p.amount, 0);
  const totalOtherBenefits = 0; // Pourrait inclure d'autres avantages

  const totalPrimes = totalRegionalPrimes + totalGrdPrimes + totalOtherBenefits;
  const remainingCost = Math.max(0, totalWithVat - totalPrimes);
  const savingsPercentage = totalWithVat > 0 ? totalPrimes / totalWithVat : 0;

  return {
    totalEstimatedCost: Math.round(totalEstimatedCost),
    vatRate,
    vatAmount: Math.round(vatAmount),
    totalWithVat: Math.round(totalWithVat),
    totalRegionalPrimes: Math.round(totalRegionalPrimes),
    totalGrdPrimes: Math.round(totalGrdPrimes),
    totalOtherBenefits: Math.round(totalOtherBenefits),
    remainingCost: Math.round(remainingCost),
    savingsPercentage,
  };
}

/**
 * Fonction principale de calcul des primes
 */
export function calculatePrimes(
  property: PropertyInfo,
  household: HouseholdInfo,
  works: WorkItem[]
): PrimeCalculation {
  // Calculer le coût total estimé
  let totalEstimatedCost = 0;
  for (const work of works) {
    if (work.estimatedCost) {
      totalEstimatedCost += work.estimatedCost;
    } else {
      totalEstimatedCost += DEFAULT_COSTS[work.type] * work.quantity;
    }
  }

  // Calculer les primes régionales selon la région
  let regionalResult: RegionalResult;

  switch (property.region) {
    case 'FL':
      regionalResult = calculateFlandersPrimes(
        works,
        household.flandersCategory || 2,
        totalEstimatedCost
      );
      break;
    case 'WL':
      regionalResult = calculateWalloniaPrimes(works, household, totalEstimatedCost);
      break;
    case 'BXL':
      regionalResult = calculateBrusselsPrimes(
        works,
        household.brusselsCategory || 'medium',
        property
      );
      break;
    default:
      throw new Error(`Région non reconnue: ${property.region}`);
  }

  // Calculer les primes GRD
  const grdPrimes = calculateGrdPrimes(works, property.region);

  // Calculer le résumé financier
  const summary = calculateSummary(works, regionalResult, grdPrimes);

  return {
    id: generateId(),
    createdAt: new Date(),
    property,
    household,
    works,
    regionalResult,
    grdPrimes,
    summary,
  };
}

/**
 * Obtenir les catégories de revenus disponibles pour une région
 */
export function getIncomeCategoriesForRegion(region: 'FL' | 'WL' | 'BXL') {
  switch (region) {
    case 'FL':
      return [
        { value: 4, label: 'Catégorie 4 (bas revenus) - ≤ 25.520€', description: '100% du barème max' },
        { value: 3, label: 'Catégorie 3 - 25.521€ à 51.040€', description: '~75% du barème' },
        { value: 2, label: 'Catégorie 2 - 51.041€ à 86.500€', description: '~50% du barème' },
        { value: 1, label: 'Catégorie 1 (hauts revenus) - > 86.500€', description: '~25% du barème' },
      ];
    case 'WL':
      return [
        { value: 'eligible', label: `Revenus ≤ ${WALLONIA_INCOME_THRESHOLD.toLocaleString('fr-BE')}€`, description: 'Éligible aux primes' },
        { value: 'not_eligible', label: `Revenus > ${WALLONIA_INCOME_THRESHOLD.toLocaleString('fr-BE')}€`, description: 'Non éligible' },
      ];
    case 'BXL':
      return [
        { value: 'low', label: 'Revenus bas - ≤ 40.090€', description: '+20% sur les barèmes' },
        { value: 'medium', label: 'Revenus moyens - 40.091€ à 75.080€', description: 'Barèmes standard' },
        { value: 'high', label: 'Revenus élevés - > 75.080€', description: '-20% sur les barèmes' },
      ];
    default:
      return [];
  }
}
