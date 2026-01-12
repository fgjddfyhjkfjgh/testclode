// GET /api/communes/[codeIns] - Détail d'une commune

import { NextRequest, NextResponse } from 'next/server';

// Données détaillées de démonstration pour les communes
const DEMO_COMMUNE_DETAILS: Record<string, CommuneDetail> = {
  '62063': {
    code_ins: '62063',
    nom: 'Liège',
    province: 'Liège',
    population: 197013,
    superficie_km2: 69.39,
    score_opportunite: 87,
    score_densite_fg: 88.2,
    score_volume_absolu: 95.5,
    score_pouvoir_achat: 65.2,
    score_primes: 78.5,
    nb_certificats: 45231,
    labels: {
      'A++': 125,
      'A+': 452,
      A: 1856,
      B: 3254,
      C: 5421,
      D: 6852,
      E: 8125,
      F: 10256,
      G: 8890,
    },
    e_spec_moyen: 285.4,
    e_spec_median: 275.2,
    pct_maisons: 35.2,
    pct_appartements: 64.8,
    periodes_construction: {
      'Avant 1945': 48.5,
      '1945-1970': 28.5,
      '1970-1990': 15.2,
      'Après 1990': 7.8,
    },
    types_chauffage: {
      Gaz: 45.2,
      Mazout: 32.1,
      Électricité: 12.5,
      'Pompe à chaleur': 8.2,
      Biomasse: 2.0,
    },
  },
  '52011': {
    code_ins: '52011',
    nom: 'Charleroi',
    province: 'Hainaut',
    population: 201816,
    superficie_km2: 102.08,
    score_opportunite: 82,
    score_densite_fg: 80.8,
    score_volume_absolu: 88.5,
    score_pouvoir_achat: 58.5,
    score_primes: 72.5,
    nb_certificats: 38542,
    labels: {
      'A++': 95,
      'A+': 385,
      A: 1542,
      B: 2856,
      C: 4852,
      D: 5925,
      E: 7125,
      F: 8956,
      G: 6806,
    },
    e_spec_moyen: 268.2,
    e_spec_median: 258.5,
    pct_maisons: 42.1,
    pct_appartements: 57.9,
    periodes_construction: {
      'Avant 1945': 45.2,
      '1945-1970': 32.5,
      '1970-1990': 14.8,
      'Après 1990': 7.5,
    },
    types_chauffage: {
      Gaz: 52.5,
      Mazout: 28.5,
      Électricité: 10.2,
      'Pompe à chaleur': 6.8,
      Biomasse: 2.0,
    },
  },
};

interface CommuneDetail {
  code_ins: string;
  nom: string;
  province: string;
  population: number;
  superficie_km2: number;
  score_opportunite: number;
  score_densite_fg: number;
  score_volume_absolu: number;
  score_pouvoir_achat: number;
  score_primes: number;
  nb_certificats: number;
  labels: Record<string, number>;
  e_spec_moyen: number;
  e_spec_median: number;
  pct_maisons: number;
  pct_appartements: number;
  periodes_construction: Record<string, number>;
  types_chauffage: Record<string, number>;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ codeIns: string }> }
) {
  const { codeIns } = await params;

  const commune = DEMO_COMMUNE_DETAILS[codeIns];

  if (!commune) {
    return NextResponse.json(
      { error: 'Commune non trouvée', code_ins: codeIns },
      { status: 404 }
    );
  }

  return NextResponse.json(commune);
}
