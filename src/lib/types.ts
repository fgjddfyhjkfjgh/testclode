// Types pour l'application HeatMap Rénovation Wallonie

export type LabelPEB = 'A++' | 'A+' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';

export type Province = 'Brabant wallon' | 'Hainaut' | 'Liège' | 'Luxembourg' | 'Namur';

export interface ODWBRecord {
  province: string;
  commune: string;
  ins_commune: string;
  label_peb: LabelPEB;
  e_spec: number;
  type_batiment?: string;
  vecteur_energetique?: string;
}

export interface ODWBResponse {
  total_count: number;
  results: ODWBRecord[];
}

export interface CommuneStats {
  id: number;
  codeIns: string;
  nom: string;
  province: string;
  totalCertificats: number;
  pctLabelA: number;
  pctLabelB: number;
  pctLabelC: number;
  pctLabelD: number;
  pctLabelE: number;
  pctLabelF: number;
  pctLabelG: number;
  eSpecMoyen: number;
  scorePotentiel: number;
  potentielLabel: string;
  statsParType: string | null;
  updatedAt: Date;
}

export interface StatsParType {
  type: string;
  count: number;
  pctFG: number;
  eSpecMoyen: number;
}

export interface PotentielInfo {
  label: string;
  color: string;
}

export interface CommunesListParams {
  province?: string;
  sort?: 'potentiel' | 'nom' | 'volume';
  limit?: number;
  offset?: number;
}

export interface CommunesListResponse {
  communes: CommuneStats[];
  total: number;
  hasMore: boolean;
}
