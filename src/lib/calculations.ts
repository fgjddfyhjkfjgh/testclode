// Fonctions de calcul pour les statistiques de rénovation

import type { PotentielInfo, LabelPEB } from './types';

// Couleurs des labels PEB
export const LABEL_COLORS: Record<LabelPEB, string> = {
  'A++': '#006837',
  'A+': '#1a9850',
  'A': '#66bd63',
  'B': '#a6d96a',
  'C': '#d9ef8b',
  'D': '#fee08b',
  'E': '#fdae61',
  'F': '#f46d43',
  'G': '#d73027',
};

// Classification du potentiel de rénovation
export function getPotentielLabel(pctFG: number): PotentielInfo {
  if (pctFG >= 50) return { label: 'Très fort', color: 'red' };
  if (pctFG >= 35) return { label: 'Fort', color: 'orange' };
  if (pctFG >= 20) return { label: 'Modéré', color: 'yellow' };
  return { label: 'Faible', color: 'green' };
}

// Calcul du score de potentiel (pour classement)
export function calculateScorePotentiel(pctFG: number, totalCertificats: number): number {
  return pctFG * Math.sqrt(totalCertificats);
}

// Calcul du pourcentage pour un label
export function calculatePercentage(count: number, total: number): number {
  return total > 0 ? (count / total) * 100 : 0;
}

// Calcul de la moyenne
export function calculateAverage(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}

// Classes CSS pour les badges de potentiel
export function getPotentielBadgeClasses(color: string): string {
  const colorMap: Record<string, string> = {
    red: 'bg-red-100 text-red-800',
    orange: 'bg-orange-100 text-orange-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    green: 'bg-green-100 text-green-800',
  };
  return colorMap[color] || colorMap.green;
}

// Formater les nombres
export function formatNumber(num: number, decimals: number = 0): string {
  return num.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// Formater les pourcentages
export function formatPercentage(num: number): string {
  return `${num.toFixed(1)}%`;
}
