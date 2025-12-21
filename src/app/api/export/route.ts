// API Route : POST /api/export - Export CSV des communes

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { codes } = await request.json();

    if (!codes || !Array.isArray(codes) || codes.length === 0) {
      return NextResponse.json(
        { error: 'Codes de communes requis' },
        { status: 400 }
      );
    }

    // Récupérer les communes
    const communes = await prisma.communeStats.findMany({
      where: {
        codeIns: {
          in: codes,
        },
      },
      orderBy: {
        scorePotentiel: 'desc',
      },
    });

    // Générer le CSV
    const headers = [
      'Code INS',
      'Commune',
      'Province',
      'Total Certificats',
      '% Passoires (F+G)',
      'E_spec Moyen',
      'Score Potentiel',
      'Potentiel',
    ];

    const rows = communes.map(c => [
      c.codeIns,
      c.nom,
      c.province,
      c.totalCertificats.toString(),
      ((c.pctLabelF + c.pctLabelG).toFixed(1)) + '%',
      c.eSpecMoyen.toFixed(1),
      c.scorePotentiel.toFixed(1),
      c.potentielLabel,
    ]);

    const csv = [
      headers.join(';'),
      ...rows.map(row => row.join(';')),
    ].join('\n');

    // Retourner le CSV
    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="communes-renovation-${new Date().toISOString().split('T')[0]}.csv"`,
      },
    });
  } catch (error) {
    console.error('Error exporting communes:', error);
    return NextResponse.json(
      { error: 'Erreur lors de l\'export' },
      { status: 500 }
    );
  }
}
