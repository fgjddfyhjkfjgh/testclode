/**
 * Keywords configuration for content classification
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * Keywords are in French, Dutch, and German to cover all Belgian languages
 */

import { ContentCategory, KeywordConfig } from '@/types/veille';

/**
 * Keywords related to subsidies and financial incentives
 */
export const PRIMES_KEYWORDS: string[] = [
  // French
  'prime', 'primes', 'subvention', 'subventions', 'aide', 'aides',
  'montant', 'montants', 'barème', 'barèmes', 'plafond', 'plafonds',
  'budget', 'budgets', 'épuisé', 'épuisement', 'prolongé', 'prolongation',
  'augmentation', 'augmenté', 'diminution', 'diminué', 'modification',
  'Renolution', 'Rénopack', 'Écopack', 'Primes Habitation',
  'remboursement', 'incitant', 'incitants', 'bonus',
  'catégorie de revenus', 'revenus modestes', 'revenus précaires',

  // Dutch
  'premie', 'premies', 'subsidie', 'subsidies', 'steun',
  'bedrag', 'bedragen', 'barema', 'plafond',
  'MijnVerbouwPremie', 'MijnVerbouwlening',
  'budget', 'uitgeput', 'verlengd', 'verhoging', 'verhoogd',
  'wijziging', 'gewijzigd', 'terugbetaling',
  'inkomenscategorie', 'laag inkomen',

  // German
  'Prämie', 'Prämien', 'Zuschuss', 'Förderung',
];

/**
 * Keywords related to regulatory obligations
 */
export const OBLIGATIONS_KEYWORDS: string[] = [
  // French
  'obligation', 'obligations', 'obligatoire', 'obligatoires',
  'interdiction', 'interdictions', 'interdit', 'interdite',
  'label', 'labels', 'certificat', 'certificats', 'PEB', 'EPB',
  'délai', 'délais', 'échéance', 'échéances', 'deadline',
  'amende', 'amendes', 'sanction', 'sanctions', 'pénalité',
  'location', 'louer', 'vente', 'vendre', 'propriétaire',
  'copropriété', 'copropriétés', 'immeuble', 'immeubles',
  'minimum', 'minimale', 'exigence', 'exigences',
  'conformité', 'conforme', 'non-conforme',
  'entrée en vigueur', 'applicable', 'application',

  // Dutch
  'verplichting', 'verplichtingen', 'verplicht',
  'verbod', 'verboden',
  'EPC', 'energieprestatie', 'energielabel',
  'deadline', 'termijn', 'uiterste datum',
  'boete', 'boetes', 'sanctie', 'sancties',
  'verhuur', 'verhuren', 'verkoop', 'verkopen', 'eigenaar',
  'mede-eigendom', 'appartementsgebouw',
  'minimum', 'minimale', 'eis', 'eisen',
  'conformiteit', 'conform', 'niet-conform',
  'inwerkingtreding', 'van toepassing',

  // German
  'Pflicht', 'Verpflichtung', 'Verbot',
  'Energieausweis', 'Frist', 'Strafe',
];

/**
 * Keywords related to equipment and installations
 */
export const EQUIPEMENTS_KEYWORDS: string[] = [
  // French
  'chaudière', 'chaudières', 'chauffage',
  'mazout', 'fioul', 'fuel',
  'gaz', 'naturel',
  'PAC', 'pompe à chaleur', 'pompes à chaleur',
  'photovoltaïque', 'panneaux solaires', 'solaire',
  'isolation', 'isoler', 'isolant', 'isolants',
  'toiture', 'toit', 'mur', 'murs', 'façade', 'façades',
  'sol', 'plancher', 'cave',
  'châssis', 'fenêtre', 'fenêtres', 'vitrage', 'double vitrage', 'triple vitrage',
  'ventilation', 'VMC', 'double flux',
  'ECS', 'eau chaude', 'chauffe-eau', 'boiler',
  'condensation', 'basse température',
  'thermique', 'énergétique',

  // Dutch
  'ketel', 'ketels', 'verwarming',
  'stookolie', 'mazout',
  'aardgas', 'gas',
  'warmtepomp', 'warmtepompen',
  'zonnepanelen', 'fotovoltaïsch', 'PV',
  'isolatie', 'isoleren', 'isolatiemateriaal',
  'dak', 'muur', 'muren', 'gevel', 'gevels',
  'vloer', 'kelder',
  'raam', 'ramen', 'beglazing', 'dubbel glas', 'driedubbel glas',
  'ventilatie', 'mechanische ventilatie',
  'warm water', 'boiler',
  'condensatie', 'lage temperatuur',

  // German
  'Heizkessel', 'Heizung', 'Heizöl',
  'Wärmepumpe', 'Solaranlage', 'Photovoltaik',
  'Dämmung', 'Fenster', 'Lüftung',
];

/**
 * Keywords related to procedures and administrative processes
 */
export const PROCEDURES_KEYWORDS: string[] = [
  // French
  'formulaire', 'formulaires', 'demande', 'demandes',
  'procédure', 'procédures', 'démarche', 'démarches',
  'audit', 'audits', 'auditeur', 'auditeurs',
  'certificateur', 'certificateurs', 'certification',
  'agrément', 'agréments', 'agréé', 'agréée',
  'dossier', 'dossiers', 'document', 'documents',
  'inscription', 'enregistrement', 'enregistrer',
  'formation', 'formations', 'recyclage',
  'reconnaissance', 'reconnu', 'reconnue',
  'guichet', 'guichets', 'administration',
  'délai de traitement', 'instruction',

  // Dutch
  'formulier', 'formulieren', 'aanvraag', 'aanvragen',
  'procedure', 'procedures', 'stappen',
  'audit', 'auditor', 'auditoren',
  'certificeerder', 'certificering',
  'erkenning', 'erkend', 'erkende',
  'dossier', 'dossiers', 'document', 'documenten',
  'inschrijving', 'registratie', 'registreren',
  'opleiding', 'opleidingen', 'bijscholing',
  'loket', 'loketten', 'administratie',
  'behandelingstermijn', 'behandeling',

  // German
  'Formular', 'Antrag', 'Verfahren',
  'Zertifizierung', 'Anerkennung',
  'Dokument', 'Anmeldung', 'Schulung',
];

/**
 * Urgent keywords that trigger immediate alerts
 */
export const URGENT_KEYWORDS: string[] = [
  // French
  'épuisé', 'épuisement', 'suspendu', 'suspension',
  'urgent', 'urgence', 'immédiat', 'immédiate',
  'dernier délai', 'dernière chance',
  'fin', 'clôture', 'fermeture',
  'attention', 'important', 'critique',

  // Dutch
  'uitgeput', 'opgeschort', 'schorsing',
  'dringend', 'onmiddellijk',
  'laatste kans', 'uiterste',
  'einde', 'sluiting', 'afsluiting',
  'opgelet', 'belangrijk', 'kritiek',
];

/**
 * All keyword configurations
 */
export const KEYWORD_CONFIGS: KeywordConfig[] = [
  {
    category: 'primes',
    keywords: PRIMES_KEYWORDS,
    weight: 1.5, // Higher weight for financial topics
  },
  {
    category: 'obligations',
    keywords: OBLIGATIONS_KEYWORDS,
    weight: 1.3, // High weight for regulatory obligations
  },
  {
    category: 'equipements',
    keywords: EQUIPEMENTS_KEYWORDS,
    weight: 1.0,
  },
  {
    category: 'procedures',
    keywords: PROCEDURES_KEYWORDS,
    weight: 0.8,
  },
];

/**
 * Get keywords for a specific category
 */
export function getKeywordsByCategory(category: ContentCategory): string[] {
  const config = KEYWORD_CONFIGS.find((c) => c.category === category);
  return config?.keywords ?? [];
}

/**
 * Get all keywords as a flat array
 */
export function getAllKeywords(): string[] {
  return KEYWORD_CONFIGS.flatMap((config) => config.keywords);
}

/**
 * Get keyword weight for a category
 */
export function getCategoryWeight(category: ContentCategory): number {
  const config = KEYWORD_CONFIGS.find((c) => c.category === category);
  return config?.weight ?? 1.0;
}

/**
 * Check if a keyword is urgent
 */
export function isUrgentKeyword(keyword: string): boolean {
  return URGENT_KEYWORDS.some(
    (urgent) => keyword.toLowerCase().includes(urgent.toLowerCase())
  );
}
