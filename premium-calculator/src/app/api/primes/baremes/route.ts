import { NextRequest, NextResponse } from 'next/server';
import { Region, WorkType } from '@/types';
import {
  FLANDERS_BAREMES,
  WALLONIA_BAREMES,
  BRUSSELS_BAREMES,
  BAREMES_LAST_UPDATE,
  BAREMES_VALID_UNTIL,
  OFFICIAL_PORTALS,
} from '@/data/baremes';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const region = searchParams.get('region') as Region | null;
  const workType = searchParams.get('workType') as WorkType | null;

  // Si une région est spécifiée, retourner les barèmes de cette région
  if (region) {
    let baremes;
    switch (region) {
      case 'FL':
        baremes = workType ? FLANDERS_BAREMES[workType] : FLANDERS_BAREMES;
        break;
      case 'WL':
        baremes = workType ? WALLONIA_BAREMES[workType] : WALLONIA_BAREMES;
        break;
      case 'BXL':
        baremes = workType ? BRUSSELS_BAREMES[workType] : BRUSSELS_BAREMES;
        break;
      default:
        return NextResponse.json(
          { error: 'Région invalide' },
          { status: 400 }
        );
    }

    return NextResponse.json({
      region,
      portal: OFFICIAL_PORTALS[region],
      baremes,
      lastUpdate: BAREMES_LAST_UPDATE.toISOString(),
      validUntil: BAREMES_VALID_UNTIL.toISOString(),
    });
  }

  // Sinon, retourner tous les barèmes
  return NextResponse.json({
    FL: {
      portal: OFFICIAL_PORTALS.FL,
      baremes: FLANDERS_BAREMES,
    },
    WL: {
      portal: OFFICIAL_PORTALS.WL,
      baremes: WALLONIA_BAREMES,
    },
    BXL: {
      portal: OFFICIAL_PORTALS.BXL,
      baremes: BRUSSELS_BAREMES,
    },
    lastUpdate: BAREMES_LAST_UPDATE.toISOString(),
    validUntil: BAREMES_VALID_UNTIL.toISOString(),
  });
}
