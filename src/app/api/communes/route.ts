// API Route : GET /api/communes - Liste des communes avec filtres

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import type { CommunesListResponse } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const province = searchParams.get('province');
    const sort = searchParams.get('sort') || 'potentiel';
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');

    // Construire la query avec filtres
    const where = province && province !== 'Toutes'
      ? { province }
      : {};

    // Définir le tri
    let orderBy: any = {};
    switch (sort) {
      case 'nom':
        orderBy = { nom: 'asc' };
        break;
      case 'volume':
        orderBy = { totalCertificats: 'desc' };
        break;
      case 'potentiel':
      default:
        orderBy = { scorePotentiel: 'desc' };
        break;
    }

    // Compter le total
    const total = await prisma.communeStats.count({ where });

    // Récupérer les communes
    const communes = await prisma.communeStats.findMany({
      where,
      orderBy,
      take: limit,
      skip: offset,
    });

    const response: CommunesListResponse = {
      communes: communes.map(c => ({
        ...c,
        updatedAt: new Date(c.updatedAt),
      })),
      total,
      hasMore: offset + limit < total,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching communes:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des communes' },
      { status: 500 }
    );
  }
}
