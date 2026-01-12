/**
 * Types for the Renovation Priority Guide
 * Feature #4 - Guide Travaux par Ordre de Priorité
 */

export interface Technique {
  name: string;
  description: string;
  pros: string[];
  cons: string[];
  suitableFor: string[];
}

export interface PriceRange {
  description: string;
  unit: string;
  low: number;
  medium: number;
  high: number;
}

export interface RegionalPrimes {
  flanders: string[];
  wallonia: string[];
  brussels: string[];
}

export interface WorkType {
  id: string;
  priority: number; // 1 = most priority
  title: string;
  subtitle: string;
  icon: string;
  impactPercent: { min: number; max: number };
  roiYears: { min: number; max: number };

  whyImportant: string;
  whyThisOrder: string;
  techniques: Technique[];
  attentionPoints: string[];
  commonMistakes: string[];
  questionsToAsk: string[];

  priceRanges: PriceRange[];

  linkedPrimes: RegionalPrimes;
}

export interface RenovationGuideData {
  title: string;
  introduction: string;
  triasEnergeticaExplanation: string;
  disclaimer: string;
  lastUpdated: string;
  workTypes: WorkType[];
}

export type WorkTypeId =
  | 'roof'
  | 'walls'
  | 'floor'
  | 'windows'
  | 'ventilation'
  | 'heating';

export type Region = 'flanders' | 'wallonia' | 'brussels';
