// API Route : GET /api/communes/[code] - Détail d'une commune

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await params;

    const commune = await prisma.communeStats.findUnique({
      where: { codeIns: code },
    });

    if (!commune) {
      return NextResponse.json(
        { error: 'Commune non trouvée' },
        { status: 404 }
      );
    }

    // Parser statsParType si présent
    let statsParType = null;
    if (commune.statsParType) {
      try {
        statsParType = JSON.parse(commune.statsParType);
      } catch (e) {
        console.error('Error parsing statsParType:', e);
      }
    }

    return NextResponse.json({
      ...commune,
      updatedAt: new Date(commune.updatedAt),
      statsParType,
    });
  } catch (error) {
    console.error('Error fetching commune:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération de la commune' },
      { status: 500 }
    );
  }
}
