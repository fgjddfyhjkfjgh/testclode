import { Region } from '@/types';

/**
 * Détermine la région belge à partir d'un code postal
 * Flandre: 1500-3999 + 8000-9999
 * Wallonie: 4000-7999
 * Bruxelles: 1000-1299
 */
export function getRegionFromPostalCode(postalCode: string): Region | null {
  const code = parseInt(postalCode, 10);

  if (isNaN(code) || code < 1000 || code > 9999) {
    return null;
  }

  // Bruxelles: 1000-1299
  if (code >= 1000 && code <= 1299) {
    return 'BXL';
  }

  // Flandre: 1500-3999 et 8000-9999
  if ((code >= 1500 && code <= 3999) || (code >= 8000 && code <= 9999)) {
    return 'FL';
  }

  // Wallonie: 4000-7999
  if (code >= 4000 && code <= 7999) {
    return 'WL';
  }

  // Brabant wallon: 1300-1499 (Wallonie)
  if (code >= 1300 && code <= 1499) {
    return 'WL';
  }

  return null;
}

/**
 * Valide un code postal belge
 */
export function isValidPostalCode(postalCode: string): boolean {
  const code = parseInt(postalCode, 10);
  return !isNaN(code) && code >= 1000 && code <= 9999;
}

/**
 * Formate un montant en euros
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('fr-BE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formate un pourcentage
 */
export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('fr-BE', {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(value);
}

/**
 * Formate une date
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('fr-BE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

/**
 * Génère un ID unique
 */
export function generateId(): string {
  return `calc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Vérifie si un bâtiment a plus de 10 ans
 */
export function isBuildingOver10Years(constructionPeriod: string): boolean {
  const currentYear = new Date().getFullYear();

  switch (constructionPeriod) {
    case 'before_1945':
    case '1945_1970':
    case '1971_1990':
    case '1991_2005':
    case '2006_2012':
      return true;
    case 'after_2012':
      // Pour simplifier, on considère que les bâtiments après 2012 ont moins de 10 ans
      // En réalité, il faudrait l'année exacte
      return currentYear >= 2022;
    default:
      return true;
  }
}

/**
 * Calcule le plafond de revenus Wallonie ajusté pour les enfants à charge
 */
export function calculateWalloniaIncomeThreshold(
  baseThreshold: number,
  childDeduction: number,
  numberOfChildren: number
): number {
  return baseThreshold - (childDeduction * numberOfChildren);
}

/**
 * Classe utilitaire pour combiner des noms de classe CSS
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
