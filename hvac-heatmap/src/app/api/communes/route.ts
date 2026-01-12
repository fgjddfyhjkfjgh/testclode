// GET /api/communes - Liste des communes avec statistiques PEB

import { NextRequest, NextResponse } from 'next/server';

// Types pour les données de commune
interface CommuneData {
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

// Données de démonstration pour les communes wallonnes principales
// En production, ces données viendraient de la base de données synchronisée avec ODWB
const DEMO_COMMUNES: CommuneData[] = [
  {
    code_ins: '62063',
    nom: 'Liège',
    province: 'Liège',
    score_opportunite: 87,
    pct_labels_fg: 62.9,
    nb_certificats: 45231,
    nb_labels_fg: 28456,
    e_spec_moyen: 285.4,
    pct_maisons: 35.2,
    pct_chauffage_mazout: 32.1,
    pct_avant_1945: 48.5,
  },
  {
    code_ins: '52011',
    nom: 'Charleroi',
    province: 'Hainaut',
    score_opportunite: 82,
    pct_labels_fg: 58.5,
    nb_certificats: 38542,
    nb_labels_fg: 22547,
    e_spec_moyen: 268.2,
    pct_maisons: 42.1,
    pct_chauffage_mazout: 28.5,
    pct_avant_1945: 45.2,
  },
  {
    code_ins: '92094',
    nom: 'Namur',
    province: 'Namur',
    score_opportunite: 75,
    pct_labels_fg: 52.3,
    nb_certificats: 22156,
    nb_labels_fg: 11587,
    e_spec_moyen: 245.8,
    pct_maisons: 48.5,
    pct_chauffage_mazout: 35.2,
    pct_avant_1945: 38.6,
  },
  {
    code_ins: '53053',
    nom: 'Mons',
    province: 'Hainaut',
    score_opportunite: 78,
    pct_labels_fg: 55.8,
    nb_certificats: 18234,
    nb_labels_fg: 10175,
    e_spec_moyen: 258.4,
    pct_maisons: 45.2,
    pct_chauffage_mazout: 38.5,
    pct_avant_1945: 42.1,
  },
  {
    code_ins: '63079',
    nom: 'Verviers',
    province: 'Liège',
    score_opportunite: 85,
    pct_labels_fg: 65.2,
    nb_certificats: 12456,
    nb_labels_fg: 8121,
    e_spec_moyen: 298.5,
    pct_maisons: 38.5,
    pct_chauffage_mazout: 42.3,
    pct_avant_1945: 55.2,
  },
  {
    code_ins: '57081',
    nom: 'Tournai',
    province: 'Hainaut',
    score_opportunite: 72,
    pct_labels_fg: 51.2,
    nb_certificats: 14562,
    nb_labels_fg: 7456,
    e_spec_moyen: 242.1,
    pct_maisons: 52.3,
    pct_chauffage_mazout: 35.8,
    pct_avant_1945: 36.5,
  },
  {
    code_ins: '81001',
    nom: 'Arlon',
    province: 'Luxembourg',
    score_opportunite: 68,
    pct_labels_fg: 48.5,
    nb_certificats: 6542,
    nb_labels_fg: 3173,
    e_spec_moyen: 235.2,
    pct_maisons: 58.2,
    pct_chauffage_mazout: 45.2,
    pct_avant_1945: 32.1,
  },
  {
    code_ins: '25091',
    nom: 'Wavre',
    province: 'Brabant wallon',
    score_opportunite: 55,
    pct_labels_fg: 38.2,
    nb_certificats: 8956,
    nb_labels_fg: 3421,
    e_spec_moyen: 198.5,
    pct_maisons: 62.1,
    pct_chauffage_mazout: 22.5,
    pct_avant_1945: 18.5,
  },
  {
    code_ins: '64065',
    nom: 'Seraing',
    province: 'Liège',
    score_opportunite: 88,
    pct_labels_fg: 68.5,
    nb_certificats: 15234,
    nb_labels_fg: 10435,
    e_spec_moyen: 312.5,
    pct_maisons: 32.5,
    pct_chauffage_mazout: 38.2,
    pct_avant_1945: 58.2,
  },
  {
    code_ins: '52021',
    nom: 'Châtelet',
    province: 'Hainaut',
    score_opportunite: 81,
    pct_labels_fg: 59.8,
    nb_certificats: 8542,
    nb_labels_fg: 5108,
    e_spec_moyen: 275.2,
    pct_maisons: 45.8,
    pct_chauffage_mazout: 35.2,
    pct_avant_1945: 48.5,
  },
  {
    code_ins: '62009',
    nom: 'Ans',
    province: 'Liège',
    score_opportunite: 72,
    pct_labels_fg: 60.0,
    nb_certificats: 8542,
    nb_labels_fg: 5125,
    e_spec_moyen: 275.2,
    pct_maisons: 42.1,
    pct_chauffage_mazout: 28.5,
    pct_avant_1945: 45.2,
  },
  {
    code_ins: '53014',
    nom: 'Boussu',
    province: 'Hainaut',
    score_opportunite: 79,
    pct_labels_fg: 62.5,
    nb_certificats: 6234,
    nb_labels_fg: 3896,
    e_spec_moyen: 285.2,
    pct_maisons: 55.2,
    pct_chauffage_mazout: 42.1,
    pct_avant_1945: 52.3,
  },
  {
    code_ins: '91141',
    nom: 'Yvoir',
    province: 'Namur',
    score_opportunite: 65,
    pct_labels_fg: 45.2,
    nb_certificats: 2456,
    nb_labels_fg: 1110,
    e_spec_moyen: 225.5,
    pct_maisons: 72.5,
    pct_chauffage_mazout: 55.2,
    pct_avant_1945: 35.2,
  },
  {
    code_ins: '84077',
    nom: 'Virton',
    province: 'Luxembourg',
    score_opportunite: 62,
    pct_labels_fg: 42.8,
    nb_certificats: 3256,
    nb_labels_fg: 1394,
    e_spec_moyen: 218.5,
    pct_maisons: 68.5,
    pct_chauffage_mazout: 48.5,
    pct_avant_1945: 28.5,
  },
  {
    code_ins: '25014',
    nom: 'Braine-l\'Alleud',
    province: 'Brabant wallon',
    score_opportunite: 48,
    pct_labels_fg: 32.5,
    nb_certificats: 9856,
    nb_labels_fg: 3203,
    e_spec_moyen: 185.2,
    pct_maisons: 65.2,
    pct_chauffage_mazout: 18.5,
    pct_avant_1945: 15.2,
  },
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  // Paramètres de filtrage
  const province = searchParams.get('province');
  const scoreMin = searchParams.get('scoreMin');
  const scoreMax = searchParams.get('scoreMax');
  const pctFgMin = searchParams.get('pctFgMin');

  let filteredCommunes = [...DEMO_COMMUNES];

  // Appliquer les filtres
  if (province) {
    filteredCommunes = filteredCommunes.filter(
      (c) => c.province.toLowerCase() === province.toLowerCase()
    );
  }

  if (scoreMin) {
    const min = parseFloat(scoreMin);
    filteredCommunes = filteredCommunes.filter((c) => c.score_opportunite >= min);
  }

  if (scoreMax) {
    const max = parseFloat(scoreMax);
    filteredCommunes = filteredCommunes.filter((c) => c.score_opportunite <= max);
  }

  if (pctFgMin) {
    const min = parseFloat(pctFgMin);
    filteredCommunes = filteredCommunes.filter((c) => c.pct_labels_fg >= min);
  }

  // Trier par score d'opportunité décroissant
  filteredCommunes.sort((a, b) => b.score_opportunite - a.score_opportunite);

  return NextResponse.json({
    total: filteredCommunes.length,
    communes: filteredCommunes,
  });
}
