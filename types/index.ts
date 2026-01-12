// PEB/EPC Labels
export type PEBLabel = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';

// Belgian Regions
export type Region = 'flanders' | 'wallonia' | 'brussels';

// Building data
export type Building = {
  id: string;
  address: string;
  postalCode: string;
  municipality: string;
  region: Region;
  pebScore: PEBLabel | null;
  pebCertificateId: string | null;
  coordinates: [number, number]; // [lng, lat] WGS84
  buildingYear: number | null;
  surface: number | null;
};

// Prime calculation
export type WorkType =
  | 'insulation_roof'
  | 'insulation_wall'
  | 'insulation_floor'
  | 'windows'
  | 'heating_heatpump'
  | 'heating_condensing'
  | 'solar_panels'
  | 'solar_thermal'
  | 'ventilation';

export type IncomeCategory = 'low' | 'medium' | 'high';

export type PrimeCalculationInput = {
  region: Region;
  workType: WorkType;
  surface?: number;
  income: IncomeCategory;
  currentPEB?: PEBLabel;
  targetPEB?: PEBLabel;
};

export type PrimeCalculationResult = {
  amount: number;
  breakdown: {
    basePrime: number;
    incomeBonus: number;
    pebBonus: number;
  };
  eligibility: boolean;
  requirements: string[];
};

// GeoJSON types for mapping
export type GeoJSONPoint = {
  type: 'Point';
  coordinates: [number, number];
};

export type GeoJSONPolygon = {
  type: 'Polygon';
  coordinates: [number, number][][];
};

export type BuildingFeature = {
  type: 'Feature';
  geometry: GeoJSONPoint | GeoJSONPolygon;
  properties: Building;
};
