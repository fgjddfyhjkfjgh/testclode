// Types pour l'API ODWB (Open Data Wallonie-Bruxelles)

export interface ODWBRecord {
  province: string;
  commune: string;
  code_ins: string;
  e_spec: number;
  label_peb: string;
  type_batiment: string;
  annee_construction: string;
  type_chauffage: string;
  vecteur_energetique: string;
  date_certification: string;
}

export interface ODWBResponse {
  total_count: number;
  results: ODWBRecord[];
}

export interface CommuneStats {
  code_ins: string;
  nom: string;
  province: string;
  nb_certificats_total: number;
  labels: Record<string, number>;
  e_spec_values: number[];
  types_batiment: Record<string, number>;
  types_chauffage: Record<string, number>;
  periodes_construction: Record<string, number>;
}

export interface CommuneScore {
  code_ins: string;
  score_global: number;
  score_densite_fg: number;
  score_volume_absolu: number;
  score_accessibilite: number;
  score_pouvoir_achat: number;
  score_primes: number;
  date_calcul: Date;
}

export interface FilterState {
  labels: string[];
  typeBatiment: string[];
  periodeConstruction: string[];
  typeChauffage: string[];
  scoreMin: number;
  scoreMax: number;
}

export interface CommuneProperties {
  code_ins: string;
  nom: string;
  province: string;
  score_opportunite: number;
  pct_labels_fg: number;
  nb_certificats: number;
  nb_labels_fg: number;
  e_spec_moyen: number;
  pct_maisons: number;
  pct_chauffage_mazout: number;
  pct_avant_1945: number;
}

export const DEFAULT_FILTERS: FilterState = {
  labels: ['F', 'G'],
  typeBatiment: [],
  periodeConstruction: [],
  typeChauffage: [],
  scoreMin: 0,
  scoreMax: 100,
};

export const LABEL_OPTIONS = ['A++', 'A+', 'A', 'B', 'C', 'D', 'E', 'F', 'G'];

export const TYPE_BATIMENT_OPTIONS = [
  { value: 'maison', label: 'Maison unifamiliale' },
  { value: 'appartement', label: 'Appartement' },
  { value: 'immeuble', label: 'Immeuble de rapport' },
];

export const PERIODE_OPTIONS = [
  { value: 'avant_1945', label: 'Avant 1945' },
  { value: '1945_1970', label: '1945-1970' },
  { value: '1970_1990', label: '1970-1990' },
  { value: 'apres_1990', label: 'Après 1990' },
];

export const CHAUFFAGE_OPTIONS = [
  { value: 'gaz', label: 'Gaz naturel' },
  { value: 'mazout', label: 'Mazout/Fuel' },
  { value: 'electricite', label: 'Électrique' },
  { value: 'pac', label: 'Pompe à chaleur' },
  { value: 'biomasse', label: 'Biomasse/Pellets' },
];

// Échelle de couleurs pour la carte choroplèthe
export const COLOR_SCALE = [
  { threshold: 0, color: '#2166ac' },   // Bleu foncé - Faible opportunité
  { threshold: 20, color: '#67a9cf' },  // Bleu clair
  { threshold: 40, color: '#d1e5f0' },  // Bleu très clair
  { threshold: 50, color: '#f7f7f7' },  // Neutre
  { threshold: 60, color: '#fddbc7' },  // Orange très clair
  { threshold: 80, color: '#ef8a62' },  // Orange
  { threshold: 100, color: '#b2182b' }, // Rouge foncé - Forte opportunité
];
