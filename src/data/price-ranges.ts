/**
 * Price ranges data for renovation works in Belgium
 * Source: Moyennes sectorielles ABEX, guides régionaux, retours installateurs 2024
 *
 * All prices are in EUR, HTVA (excluding VAT)
 * Last updated: 2024
 */

import { PriceRange } from '../types/renovation';

export const roofPriceRanges: PriceRange[] = [
  {
    description: 'Isolation entre chevrons (20 cm laine)',
    unit: '/m²',
    low: 25,
    medium: 40,
    high: 60,
  },
  {
    description: 'Isolation par l\'extérieur (sarking, 16 cm PUR)',
    unit: '/m²',
    low: 80,
    medium: 120,
    high: 180,
  },
  {
    description: 'Isolation combles perdus (30 cm soufflé)',
    unit: '/m²',
    low: 15,
    medium: 25,
    high: 40,
  },
];

export const wallsPriceRanges: PriceRange[] = [
  {
    description: 'Isolation murs creux (injection)',
    unit: '/m²',
    low: 20,
    medium: 30,
    high: 45,
  },
  {
    description: 'Isolation par l\'extérieur (ETICS/crépi)',
    unit: '/m²',
    low: 120,
    medium: 180,
    high: 250,
  },
  {
    description: 'Isolation par l\'intérieur (panneaux)',
    unit: '/m²',
    low: 50,
    medium: 80,
    high: 120,
  },
  {
    description: 'Bardage ventilé avec isolation',
    unit: '/m²',
    low: 150,
    medium: 220,
    high: 300,
  },
];

export const floorPriceRanges: PriceRange[] = [
  {
    description: 'Isolation plafond cave (panneaux collés)',
    unit: '/m²',
    low: 30,
    medium: 50,
    high: 80,
  },
  {
    description: 'Isolation sol sur terre-plein',
    unit: '/m²',
    low: 40,
    medium: 70,
    high: 110,
  },
  {
    description: 'Isolation vide ventilé (projection)',
    unit: '/m²',
    low: 25,
    medium: 40,
    high: 60,
  },
];

export const windowsPriceRanges: PriceRange[] = [
  {
    description: 'Châssis PVC double vitrage',
    unit: '/châssis',
    low: 350,
    medium: 500,
    high: 700,
  },
  {
    description: 'Châssis PVC triple vitrage',
    unit: '/châssis',
    low: 450,
    medium: 650,
    high: 900,
  },
  {
    description: 'Châssis aluminium double vitrage',
    unit: '/châssis',
    low: 500,
    medium: 750,
    high: 1000,
  },
  {
    description: 'Châssis aluminium triple vitrage',
    unit: '/châssis',
    low: 600,
    medium: 900,
    high: 1400,
  },
  {
    description: 'Châssis bois double vitrage',
    unit: '/châssis',
    low: 550,
    medium: 800,
    high: 1100,
  },
  {
    description: 'Remplacement vitrage seul (double)',
    unit: '/m²',
    low: 80,
    medium: 120,
    high: 180,
  },
];

export const ventilationPriceRanges: PriceRange[] = [
  {
    description: 'VMC simple flux (système C)',
    unit: '/installation',
    low: 1500,
    medium: 2500,
    high: 4000,
  },
  {
    description: 'VMC double flux (système D)',
    unit: '/installation',
    low: 4000,
    medium: 7000,
    high: 12000,
  },
  {
    description: 'Système de ventilation décentralisé',
    unit: '/unité',
    low: 400,
    medium: 700,
    high: 1200,
  },
  {
    description: 'Grilles de ventilation hygroréglables',
    unit: '/ensemble',
    low: 200,
    medium: 400,
    high: 700,
  },
];

export const heatingPriceRanges: PriceRange[] = [
  {
    description: 'PAC air-eau',
    unit: '/unité',
    low: 8000,
    medium: 12000,
    high: 18000,
  },
  {
    description: 'PAC air-air (mono-split)',
    unit: '/unité',
    low: 1500,
    medium: 2500,
    high: 4000,
  },
  {
    description: 'PAC air-air (multi-split)',
    unit: '/installation',
    low: 4000,
    medium: 7000,
    high: 12000,
  },
  {
    description: 'PAC géothermique (forage inclus)',
    unit: '/unité',
    low: 15000,
    medium: 25000,
    high: 40000,
  },
  {
    description: 'Chaudière gaz à condensation',
    unit: '/unité',
    low: 3000,
    medium: 5000,
    high: 8000,
  },
  {
    description: 'Chaudière biomasse (pellets)',
    unit: '/unité',
    low: 8000,
    medium: 12000,
    high: 18000,
  },
  {
    description: 'Chauffe-eau thermodynamique',
    unit: '/unité',
    low: 2000,
    medium: 3500,
    high: 5500,
  },
];

export const allPriceRanges = {
  roof: roofPriceRanges,
  walls: wallsPriceRanges,
  floor: floorPriceRanges,
  windows: windowsPriceRanges,
  ventilation: ventilationPriceRanges,
  heating: heatingPriceRanges,
};

/**
 * Format a price for display
 */
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('fr-BE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

/**
 * Format a price range for display
 */
export const formatPriceRange = (range: PriceRange): string => {
  return `${formatPrice(range.low)} - ${formatPrice(range.high)}${range.unit}`;
};
