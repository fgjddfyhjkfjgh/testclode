// Types principaux pour le Calculateur de Primes

// Régions belges
export type Region = 'FL' | 'WL' | 'BXL';

// Types de biens
export type PropertyType = 'house' | 'apartment' | 'building';

// Statuts d'occupation
export type OccupancyStatus = 'owner' | 'landlord' | 'bare_owner';

// Labels PEB
export type EpcLabel = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'unknown';

// Périodes de construction
export type ConstructionPeriod =
  | 'before_1945'
  | '1945_1970'
  | '1971_1990'
  | '1991_2005'
  | '2006_2012'
  | 'after_2012';

// Types de travaux
export type WorkType =
  | 'roof_insulation'
  | 'wall_insulation_interior'
  | 'wall_insulation_exterior'
  | 'floor_insulation'
  | 'windows_replacement'
  | 'double_to_triple_glazing'
  | 'heat_pump_air_water'
  | 'heat_pump_geothermal'
  | 'heat_pump_hybrid'
  | 'biomass_boiler'
  | 'district_heating'
  | 'ventilation_single'
  | 'ventilation_double'
  | 'solar_pv'
  | 'solar_thermal'
  | 'energy_audit';

// Unités de mesure
export type Unit = 'm2' | 'kW' | 'unit' | 'forfait';

// Catégories de revenus Flandre (1 = hauts revenus, 4 = bas revenus)
export type FlandersIncomeCategory = 1 | 2 | 3 | 4;

// Catégories de revenus Bruxelles
export type BrusselsIncomeCategory = 'low' | 'medium' | 'high';

// Informations sur le bien
export interface PropertyInfo {
  postalCode: string;
  region: Region;
  propertyType: PropertyType;
  constructionPeriod: ConstructionPeriod;
  occupancyStatus: OccupancyStatus;
  livingArea?: number;
  currentEpcLabel?: EpcLabel;
}

// Informations sur le ménage
export interface HouseholdInfo {
  // Pour Flandre
  flandersCategory?: FlandersIncomeCategory;
  // Pour Wallonie
  annualIncome?: number;
  dependentChildren: number;
  jointTaxReturn: boolean;
  // Pour Bruxelles
  brusselsCategory?: BrusselsIncomeCategory;
}

// Item de travaux sélectionné
export interface WorkItem {
  type: WorkType;
  quantity: number;
  unit: Unit;
  estimatedCost?: number;
}

// Détail d'une prime calculée
export interface PrimeDetail {
  workType: WorkType;
  workLabel: string;
  quantity: number;
  unit: Unit;
  unitAmount: number;
  totalAmount: number;
  maxAmount?: number;
  conditions: string[];
}

// Résultat par région
export interface RegionalResult {
  region: Region;
  programName: string;
  totalAmount: number;
  details: PrimeDetail[];
  conditions: string[];
  warnings: string[];
  sourceUrl: string;
  validUntil: Date;
  isActive: boolean; // false pour Bruxelles actuellement
}

// Prime GRD (Gestionnaire Réseau Distribution)
export interface GrdPrime {
  grdName: string; // Fluvius, ORES, Sibelga
  workType: WorkType;
  amount: number;
  conditions: string[];
}

// Résumé financier
export interface FinancialSummary {
  totalEstimatedCost: number;
  vatRate: number;
  vatAmount: number;
  totalWithVat: number;
  totalRegionalPrimes: number;
  totalGrdPrimes: number;
  totalOtherBenefits: number;
  remainingCost: number;
  savingsPercentage: number;
}

// Résultat complet du calcul
export interface PrimeCalculation {
  id: string;
  createdAt: Date;
  property: PropertyInfo;
  household: HouseholdInfo;
  works: WorkItem[];
  regionalResult: RegionalResult;
  grdPrimes: GrdPrime[];
  summary: FinancialSummary;
}

// Structure d'un barème
export interface PrimeBareme {
  id: string;
  region: Region;
  workType: WorkType;
  incomeCategory: number;
  amountPerUnit: number;
  unit: Unit;
  maxAmount?: number;
  maxPercentage?: number;
  conditions: string[];
  validFrom: Date;
  validUntil?: Date;
  sourceUrl: string;
}

// Labels des travaux en français
export const WORK_TYPE_LABELS: Record<WorkType, string> = {
  roof_insulation: 'Isolation toiture/combles',
  wall_insulation_interior: 'Isolation murs (intérieur)',
  wall_insulation_exterior: 'Isolation murs (extérieur)',
  floor_insulation: 'Isolation sol/cave',
  windows_replacement: 'Remplacement châssis',
  double_to_triple_glazing: 'Double → Triple vitrage',
  heat_pump_air_water: 'Pompe à chaleur air-eau',
  heat_pump_geothermal: 'Pompe à chaleur géothermique',
  heat_pump_hybrid: 'Pompe à chaleur hybride',
  biomass_boiler: 'Chaudière biomasse',
  district_heating: 'Raccordement réseau chaleur',
  ventilation_single: 'VMC simple flux',
  ventilation_double: 'VMC double flux',
  solar_pv: 'Panneaux photovoltaïques',
  solar_thermal: 'Chauffe-eau solaire',
  energy_audit: 'Audit énergétique',
};

// Labels des régions
export const REGION_LABELS: Record<Region, string> = {
  FL: 'Flandre',
  WL: 'Wallonie',
  BXL: 'Bruxelles',
};

// Labels des types de biens
export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  house: 'Maison unifamiliale',
  apartment: 'Appartement',
  building: 'Immeuble collectif',
};

// Labels des périodes de construction
export const CONSTRUCTION_PERIOD_LABELS: Record<ConstructionPeriod, string> = {
  before_1945: 'Avant 1945',
  '1945_1970': '1945-1970',
  '1971_1990': '1971-1990',
  '1991_2005': '1991-2005',
  '2006_2012': '2006-2012',
  after_2012: 'Après 2012',
};

// Labels des statuts d'occupation
export const OCCUPANCY_STATUS_LABELS: Record<OccupancyStatus, string> = {
  owner: 'Propriétaire occupant',
  landlord: 'Bailleur',
  bare_owner: 'Nu-propriétaire',
};

// Unités de travaux par défaut
export const WORK_UNITS: Record<WorkType, Unit> = {
  roof_insulation: 'm2',
  wall_insulation_interior: 'm2',
  wall_insulation_exterior: 'm2',
  floor_insulation: 'm2',
  windows_replacement: 'm2',
  double_to_triple_glazing: 'm2',
  heat_pump_air_water: 'forfait',
  heat_pump_geothermal: 'forfait',
  heat_pump_hybrid: 'forfait',
  biomass_boiler: 'forfait',
  district_heating: 'forfait',
  ventilation_single: 'forfait',
  ventilation_double: 'forfait',
  solar_pv: 'kW',
  solar_thermal: 'forfait',
  energy_audit: 'forfait',
};

// Unités de mesure labels
export const UNIT_LABELS: Record<Unit, string> = {
  m2: 'm²',
  kW: 'kW',
  unit: 'unité(s)',
  forfait: 'forfait',
};

// Catégories de revenus Flandre labels
export const FLANDERS_INCOME_LABELS: Record<FlandersIncomeCategory, string> = {
  4: 'Catégorie 4 (bas revenus) - ≤ 25.520€',
  3: 'Catégorie 3 - 25.521€ à 51.040€',
  2: 'Catégorie 2 - 51.041€ à 86.500€',
  1: 'Catégorie 1 (hauts revenus) - > 86.500€',
};

// Catégories de revenus Bruxelles labels
export const BRUSSELS_INCOME_LABELS: Record<BrusselsIncomeCategory, string> = {
  low: 'Revenus bas - ≤ 40.090€',
  medium: 'Revenus moyens - 40.091€ à 75.080€',
  high: 'Revenus élevés - > 75.080€',
};
