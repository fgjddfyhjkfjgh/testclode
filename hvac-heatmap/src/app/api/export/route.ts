// POST /api/export - Génération d'export CSV/Excel

import { NextRequest, NextResponse } from 'next/server';
import { generateCSV, ExportRow, generateFilename } from '@/lib/export/csv';
import { generateExcel } from '@/lib/export/excel';

// Données de démonstration (en production, viendrait de la base de données)
const DEMO_DATA: ExportRow[] = [
  {
    'Code INS': '62063',
    Commune: 'Liège',
    Province: 'Liège',
    'Score Opportunité': 87,
    'Nb Certificats PEB': 45231,
    'Nb Labels F+G': 28456,
    '% Labels F+G': '62.9',
    'E_spec moyen (kWh/m²/an)': 285.4,
    '% Maisons': '35.2',
    '% Chauffage Mazout': '32.1',
    '% Constructions avant 1945': '48.5',
  },
  {
    'Code INS': '52011',
    Commune: 'Charleroi',
    Province: 'Hainaut',
    'Score Opportunité': 82,
    'Nb Certificats PEB': 38542,
    'Nb Labels F+G': 22547,
    '% Labels F+G': '58.5',
    'E_spec moyen (kWh/m²/an)': 268.2,
    '% Maisons': '42.1',
    '% Chauffage Mazout': '28.5',
    '% Constructions avant 1945': '45.2',
  },
  {
    'Code INS': '92094',
    Commune: 'Namur',
    Province: 'Namur',
    'Score Opportunité': 75,
    'Nb Certificats PEB': 22156,
    'Nb Labels F+G': 11587,
    '% Labels F+G': '52.3',
    'E_spec moyen (kWh/m²/an)': 245.8,
    '% Maisons': '48.5',
    '% Chauffage Mazout': '35.2',
    '% Constructions avant 1945': '38.6',
  },
  {
    'Code INS': '53053',
    Commune: 'Mons',
    Province: 'Hainaut',
    'Score Opportunité': 78,
    'Nb Certificats PEB': 18234,
    'Nb Labels F+G': 10175,
    '% Labels F+G': '55.8',
    'E_spec moyen (kWh/m²/an)': 258.4,
    '% Maisons': '45.2',
    '% Chauffage Mazout': '38.5',
    '% Constructions avant 1945': '42.1',
  },
  {
    'Code INS': '63079',
    Commune: 'Verviers',
    Province: 'Liège',
    'Score Opportunité': 85,
    'Nb Certificats PEB': 12456,
    'Nb Labels F+G': 8121,
    '% Labels F+G': '65.2',
    'E_spec moyen (kWh/m²/an)': 298.5,
    '% Maisons': '38.5',
    '% Chauffage Mazout': '42.3',
    '% Constructions avant 1945': '55.2',
  },
  {
    'Code INS': '64065',
    Commune: 'Seraing',
    Province: 'Liège',
    'Score Opportunité': 88,
    'Nb Certificats PEB': 15234,
    'Nb Labels F+G': 10435,
    '% Labels F+G': '68.5',
    'E_spec moyen (kWh/m²/an)': 312.5,
    '% Maisons': '32.5',
    '% Chauffage Mazout': '38.2',
    '% Constructions avant 1945': '58.2',
  },
];

interface ExportRequest {
  format: 'csv' | 'xlsx';
  filters?: {
    scoreMin?: number;
    province?: string;
  };
  selectedCommunes?: string[];
}

export async function POST(request: NextRequest) {
  try {
    const body: ExportRequest = await request.json();
    const { format, filters, selectedCommunes } = body;

    // Filtrer les données
    let filteredData = [...DEMO_DATA];

    if (selectedCommunes && selectedCommunes.length > 0) {
      filteredData = filteredData.filter((row) =>
        selectedCommunes.includes(row['Code INS'])
      );
    }

    if (filters?.scoreMin) {
      filteredData = filteredData.filter(
        (row) => row['Score Opportunité'] >= filters.scoreMin!
      );
    }

    if (filters?.province) {
      filteredData = filteredData.filter(
        (row) => row.Province.toLowerCase() === filters.province!.toLowerCase()
      );
    }

    // Trier par score décroissant
    filteredData.sort((a, b) => b['Score Opportunité'] - a['Score Opportunité']);

    if (format === 'csv') {
      const csv = generateCSV(filteredData);
      const filename = generateFilename('retrofit-export', 'csv');

      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="${filename}"`,
        },
      });
    }

    if (format === 'xlsx') {
      const arrayBuffer = generateExcel(filteredData);
      const filename = generateFilename('retrofit-export', 'xlsx');

      return new Response(arrayBuffer, {
        headers: {
          'Content-Type':
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': `attachment; filename="${filename}"`,
        },
      });
    }

    return NextResponse.json({ error: 'Format non supporté' }, { status: 400 });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la génération de l\'export' },
      { status: 500 }
    );
  }
}
