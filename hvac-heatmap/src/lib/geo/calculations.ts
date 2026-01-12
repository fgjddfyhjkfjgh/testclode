// Algorithmes de calcul des scores d'opportunité

import { CommuneStats, CommuneScore } from '../odwb/types';

// Pondérations pour le calcul du score global
const WEIGHTS = {
  densiteFg: 0.35,      // 35% - Indicateur principal de la "qualité" du gisement
  volumeAbsolu: 0.30,   // 30% - Économies d'échelle pour la prospection
  pouvoirAchat: 0.20,   // 20% - Capacité à financer les travaux
  primes: 0.15,         // 15% - Facilite la conversion des prospects
};

// Valeurs de référence pour la normalisation
const MAX_LOGEMENTS_WALLONIE = 50000; // Liège ~ 50.000 logements F+G
const REVENU_MEDIAN_WALLONIE = 25000;

/**
 * Calcule le score de densité F/G
 * Normalise le pourcentage de labels F+G sur une échelle 0-100
 */
export function calculScoreDensiteFg(stats: CommuneStats): number {
  if (stats.nb_certificats_total === 0) return 0;

  const nbFg = (stats.labels['F'] || 0) + (stats.labels['G'] || 0);
  const pctFg = (nbFg / stats.nb_certificats_total) * 100;

  // Normalisation : 10% = score 0, 70% = score 100
  const score = ((pctFg - 10) / (70 - 10)) * 100;
  return Math.max(0, Math.min(100, score));
}

/**
 * Calcule le score de volume absolu
 * Normalise le nombre absolu de logements F+G
 */
export function calculScoreVolume(stats: CommuneStats): number {
  const nbFg = (stats.labels['F'] || 0) + (stats.labels['G'] || 0);
  const score = (nbFg / MAX_LOGEMENTS_WALLONIE) * 100;
  return Math.min(100, score);
}

/**
 * Calcule le score de pouvoir d'achat
 * Courbe en cloche : optimum autour de 1.0-1.3 fois le revenu médian
 */
export function calculScorePouvoirAchat(
  revenuMedian: number,
  revenuMedianWallonie: number = REVENU_MEDIAN_WALLONIE
): number {
  const ratio = revenuMedian / revenuMedianWallonie;

  let score: number;
  if (ratio < 0.7) {
    // Pouvoir d'achat faible
    score = (ratio / 0.7) * 60;
  } else if (ratio <= 1.3) {
    // Zone optimale
    score = 60 + ((ratio - 0.7) / 0.6) * 40;
  } else {
    // Très riches = moins de primes disponibles
    score = 100 - (ratio - 1.3) * 20;
  }

  return Math.max(0, Math.min(100, score));
}

/**
 * Calcule le score de primes disponibles
 * Basé sur le type de chauffage (mazout = primes plus élevées)
 */
export function calculScorePrimes(stats: CommuneStats): number {
  const total = stats.nb_certificats_total;
  if (total === 0) return 50;

  // Le mazout donne droit à plus de primes pour le remplacement
  const pctMazout = ((stats.types_chauffage['Mazout'] || 0) / total) * 100;
  const pctGaz = ((stats.types_chauffage['Gaz'] || 0) / total) * 100;

  // Score basé sur la proportion de chauffage mazout (prioritaire pour les primes)
  const score = (pctMazout * 1.5) + (pctGaz * 0.8);
  return Math.min(100, score);
}

/**
 * Calcule le score d'accessibilité (simplifié)
 * Basé sur la population comme proxy de l'urbanisation
 */
export function calculScoreAccessibilite(population?: number): number {
  if (!population) return 50;

  // Les communes plus peuplées sont généralement plus accessibles
  // Optimum autour de 20.000-50.000 habitants
  if (population < 5000) {
    return 40 + (population / 5000) * 20;
  } else if (population <= 50000) {
    return 60 + ((population - 5000) / 45000) * 30;
  } else {
    // Grandes villes : légère pénalité (concurrence, difficulté d'accès)
    return 90 - ((population - 50000) / 200000) * 20;
  }
}

/**
 * Calcule le score global d'opportunité pour une commune
 */
export function calculScoreGlobal(
  stats: CommuneStats,
  revenuMedian?: number,
  population?: number
): CommuneScore {
  const scoreDensiteFg = calculScoreDensiteFg(stats);
  const scoreVolumeAbsolu = calculScoreVolume(stats);
  const scorePouvoirAchat = revenuMedian
    ? calculScorePouvoirAchat(revenuMedian)
    : 50; // Valeur par défaut si données non disponibles
  const scorePrimes = calculScorePrimes(stats);
  const scoreAccessibilite = calculScoreAccessibilite(population);

  // Score global pondéré
  const scoreGlobal =
    (WEIGHTS.densiteFg * scoreDensiteFg) +
    (WEIGHTS.volumeAbsolu * scoreVolumeAbsolu) +
    (WEIGHTS.pouvoirAchat * scorePouvoirAchat) +
    (WEIGHTS.primes * scorePrimes);

  return {
    code_ins: stats.code_ins,
    score_global: Math.round(scoreGlobal * 10) / 10,
    score_densite_fg: Math.round(scoreDensiteFg * 10) / 10,
    score_volume_absolu: Math.round(scoreVolumeAbsolu * 10) / 10,
    score_accessibilite: Math.round(scoreAccessibilite * 10) / 10,
    score_pouvoir_achat: Math.round(scorePouvoirAchat * 10) / 10,
    score_primes: Math.round(scorePrimes * 10) / 10,
    date_calcul: new Date(),
  };
}

/**
 * Calcule les scores d'opportunité pour toutes les communes
 */
export function calculateOpportunityScores(
  statsMap: Map<string, CommuneStats>,
  communeData?: Map<string, { revenuMedian?: number; population?: number }>
): CommuneScore[] {
  const scores: CommuneScore[] = [];

  for (const [codeIns, stats] of statsMap) {
    const additionalData = communeData?.get(codeIns);
    const score = calculScoreGlobal(
      stats,
      additionalData?.revenuMedian,
      additionalData?.population
    );
    scores.push(score);
  }

  // Trier par score global décroissant
  scores.sort((a, b) => b.score_global - a.score_global);

  return scores;
}

/**
 * Fonctions utilitaires pour les statistiques
 */
export function average(arr: number[]): number {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

export function median(arr: number[]): number {
  if (arr.length === 0) return 0;
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}

/**
 * Calcule le pourcentage de labels F+G pour une commune
 */
export function calculatePctLabelsFG(stats: CommuneStats): number {
  if (stats.nb_certificats_total === 0) return 0;
  const nbFg = (stats.labels['F'] || 0) + (stats.labels['G'] || 0);
  return Math.round((nbFg / stats.nb_certificats_total) * 1000) / 10;
}
