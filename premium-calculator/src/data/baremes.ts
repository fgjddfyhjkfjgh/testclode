import { WorkType, FlandersIncomeCategory, BrusselsIncomeCategory } from '@/types';

// Barèmes Flandre - Mijn VerbouwPremie 2025 (après réforme juillet)
// Montants en € par unité (m², forfait, etc.)
export const FLANDERS_BAREMES: Record<WorkType, Record<FlandersIncomeCategory, number>> = {
  roof_insulation: { 4: 12, 3: 9, 2: 6, 1: 4 },
  wall_insulation_interior: { 4: 35, 3: 26, 2: 18, 1: 12 },
  wall_insulation_exterior: { 4: 35, 3: 26, 2: 18, 1: 12 },
  floor_insulation: { 4: 12, 3: 9, 2: 6, 1: 4 },
  windows_replacement: { 4: 90, 3: 68, 2: 45, 1: 30 },
  double_to_triple_glazing: { 4: 90, 3: 68, 2: 45, 1: 30 },
  heat_pump_air_water: { 4: 4800, 3: 3600, 2: 2400, 1: 2400 },
  heat_pump_geothermal: { 4: 9600, 3: 7200, 2: 4800, 1: 4800 },
  heat_pump_hybrid: { 4: 1200, 3: 1000, 2: 800, 1: 800 },
  biomass_boiler: { 4: 4000, 3: 3000, 2: 2000, 1: 1500 },
  district_heating: { 4: 2000, 3: 1500, 2: 1000, 1: 750 },
  ventilation_single: { 4: 2000, 3: 1500, 2: 1000, 1: 750 },
  ventilation_double: { 4: 4000, 3: 3000, 2: 2000, 1: 1500 },
  solar_pv: { 4: 300, 3: 225, 2: 150, 1: 100 }, // par kW
  solar_thermal: { 4: 1100, 3: 825, 2: 550, 1: 400 },
  energy_audit: { 4: 500, 3: 375, 2: 250, 1: 200 },
};

// Barèmes Wallonie - Primes Habitation février 2025 (régime temporaire)
// Montants de base en € par unité
export interface WalloniaBareme {
  baseMin: number;
  baseMax: number;
  maxPercentage: number;
  auditRequired: boolean;
}

export const WALLONIA_BAREMES: Record<WorkType, WalloniaBareme | null> = {
  roof_insulation: { baseMin: 8, baseMax: 15, maxPercentage: 70, auditRequired: false },
  wall_insulation_interior: { baseMin: 15, baseMax: 25, maxPercentage: 70, auditRequired: true },
  wall_insulation_exterior: { baseMin: 15, baseMax: 25, maxPercentage: 70, auditRequired: true },
  floor_insulation: { baseMin: 8, baseMax: 12, maxPercentage: 70, auditRequired: true },
  windows_replacement: { baseMin: 60, baseMax: 90, maxPercentage: 70, auditRequired: true },
  double_to_triple_glazing: { baseMin: 60, baseMax: 90, maxPercentage: 70, auditRequired: true },
  heat_pump_air_water: { baseMin: 1000, baseMax: 3000, maxPercentage: 50, auditRequired: true },
  heat_pump_geothermal: { baseMin: 2000, baseMax: 6000, maxPercentage: 50, auditRequired: true },
  heat_pump_hybrid: { baseMin: 500, baseMax: 1500, maxPercentage: 50, auditRequired: true },
  biomass_boiler: { baseMin: 1000, baseMax: 2500, maxPercentage: 50, auditRequired: true },
  district_heating: { baseMin: 500, baseMax: 1500, maxPercentage: 50, auditRequired: true },
  ventilation_single: { baseMin: 800, baseMax: 1500, maxPercentage: 50, auditRequired: true },
  ventilation_double: { baseMin: 1500, baseMax: 2500, maxPercentage: 50, auditRequired: true },
  solar_pv: null, // Pas de prime régionale pour PV en Wallonie
  solar_thermal: { baseMin: 1000, baseMax: 1500, maxPercentage: 50, auditRequired: true },
  energy_audit: { baseMin: 400, baseMax: 800, maxPercentage: 100, auditRequired: false },
};

// Seuils de revenus Wallonie 2025
export const WALLONIA_INCOME_THRESHOLD = 114400; // €
export const WALLONIA_CHILD_DEDUCTION = 5000; // € par enfant à charge

// Barèmes Bruxelles - Renolution (derniers barèmes connus avant suspension)
// Montants de base en € par unité
export interface BrusselsBareme {
  base: number;
  lowIncomeMultiplier: number; // +20%
  highIncomeMultiplier: number; // -20%
}

export const BRUSSELS_BAREMES: Record<WorkType, BrusselsBareme | null> = {
  roof_insulation: { base: 35, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  wall_insulation_interior: { base: 50, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  wall_insulation_exterior: { base: 65, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  floor_insulation: { base: 30, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  windows_replacement: { base: 110, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  double_to_triple_glazing: { base: 110, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  heat_pump_air_water: { base: 4500, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  heat_pump_geothermal: { base: 9000, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  heat_pump_hybrid: { base: 1500, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  biomass_boiler: { base: 3000, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  district_heating: { base: 2000, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  ventilation_single: { base: 2000, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  ventilation_double: { base: 4000, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  solar_pv: { base: 250, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 }, // par kW
  solar_thermal: { base: 2500, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
  energy_audit: { base: 600, lowIncomeMultiplier: 1.2, highIncomeMultiplier: 0.8 },
};

// Seuils de revenus Bruxelles
export const BRUSSELS_INCOME_THRESHOLDS = {
  low: 40090,
  medium: 75080,
};

// Plafond Bruxelles par logement
export const BRUSSELS_MAX_PER_UNIT = 50000;

// Bonus regroupement travaux Bruxelles
export const BRUSSELS_GROUPING_BONUS = 0.1; // +10%

// Primes GRD (Gestionnaires de Réseau de Distribution)
export interface GrdBareme {
  grdName: string;
  workType: WorkType;
  minAmount: number;
  maxAmount: number;
  regions: ('FL' | 'WL' | 'BXL')[];
}

export const GRD_BAREMES: GrdBareme[] = [
  // Fluvius (Flandre)
  { grdName: 'Fluvius', workType: 'heat_pump_air_water', minAmount: 300, maxAmount: 500, regions: ['FL'] },
  { grdName: 'Fluvius', workType: 'heat_pump_geothermal', minAmount: 400, maxAmount: 600, regions: ['FL'] },
  { grdName: 'Fluvius', workType: 'heat_pump_hybrid', minAmount: 200, maxAmount: 300, regions: ['FL'] },
  { grdName: 'Fluvius', workType: 'roof_insulation', minAmount: 50, maxAmount: 200, regions: ['FL'] },
  { grdName: 'Fluvius', workType: 'wall_insulation_exterior', minAmount: 100, maxAmount: 300, regions: ['FL'] },
  { grdName: 'Fluvius', workType: 'solar_thermal', minAmount: 200, maxAmount: 400, regions: ['FL'] },

  // ORES (Wallonie)
  { grdName: 'ORES', workType: 'heat_pump_air_water', minAmount: 250, maxAmount: 500, regions: ['WL'] },
  { grdName: 'ORES', workType: 'heat_pump_geothermal', minAmount: 350, maxAmount: 600, regions: ['WL'] },
  { grdName: 'ORES', workType: 'solar_thermal', minAmount: 150, maxAmount: 350, regions: ['WL'] },

  // Sibelga (Bruxelles)
  { grdName: 'Sibelga', workType: 'heat_pump_air_water', minAmount: 200, maxAmount: 450, regions: ['BXL'] },
  { grdName: 'Sibelga', workType: 'heat_pump_geothermal', minAmount: 300, maxAmount: 550, regions: ['BXL'] },
  { grdName: 'Sibelga', workType: 'solar_thermal', minAmount: 150, maxAmount: 300, regions: ['BXL'] },
];

// Prêts à taux zéro Wallonie
export interface ZeroInterestLoan {
  name: string;
  maxAmount: number;
  rate: number;
  maxDurationYears: number;
  region: 'WL';
}

export const ZERO_INTEREST_LOANS: ZeroInterestLoan[] = [
  { name: 'Rénopack', maxAmount: 60000, rate: 0, maxDurationYears: 30, region: 'WL' },
  { name: 'Écopack', maxAmount: 30000, rate: 0, maxDurationYears: 12, region: 'WL' },
];

// URLs des portails officiels
export const OFFICIAL_PORTALS = {
  FL: {
    name: 'Mijn VerbouwPremie',
    url: 'https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies',
  },
  WL: {
    name: 'Primes Habitation',
    url: 'https://energie.wallonie.be/fr/primes-energie',
  },
  BXL: {
    name: 'Renolution',
    url: 'https://renolution.brussels',
  },
};

// Date de dernière mise à jour des barèmes
export const BAREMES_LAST_UPDATE = new Date('2025-07-01');
export const BAREMES_VALID_UNTIL = new Date('2025-12-31');

// Coûts estimés par défaut pour les travaux (€/unité)
export const DEFAULT_COSTS: Record<WorkType, number> = {
  roof_insulation: 40, // €/m²
  wall_insulation_interior: 60, // €/m²
  wall_insulation_exterior: 120, // €/m²
  floor_insulation: 35, // €/m²
  windows_replacement: 500, // €/m²
  double_to_triple_glazing: 350, // €/m²
  heat_pump_air_water: 12000, // forfait
  heat_pump_geothermal: 25000, // forfait
  heat_pump_hybrid: 8000, // forfait
  biomass_boiler: 15000, // forfait
  district_heating: 5000, // forfait
  ventilation_single: 3000, // forfait
  ventilation_double: 6000, // forfait
  solar_pv: 1500, // €/kW
  solar_thermal: 4500, // forfait
  energy_audit: 1000, // forfait
};

// Catégories de travaux pour l'affichage
export interface WorkCategory {
  id: string;
  label: string;
  works: WorkType[];
}

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    id: 'insulation',
    label: 'Isolation',
    works: ['roof_insulation', 'wall_insulation_interior', 'wall_insulation_exterior', 'floor_insulation'],
  },
  {
    id: 'glazing',
    label: 'Vitrage',
    works: ['windows_replacement', 'double_to_triple_glazing'],
  },
  {
    id: 'heating',
    label: 'Chauffage',
    works: ['heat_pump_air_water', 'heat_pump_geothermal', 'heat_pump_hybrid', 'biomass_boiler', 'district_heating'],
  },
  {
    id: 'ventilation',
    label: 'Ventilation',
    works: ['ventilation_single', 'ventilation_double'],
  },
  {
    id: 'solar',
    label: 'Solaire',
    works: ['solar_pv', 'solar_thermal'],
  },
  {
    id: 'audit',
    label: 'Audit',
    works: ['energy_audit'],
  },
];
