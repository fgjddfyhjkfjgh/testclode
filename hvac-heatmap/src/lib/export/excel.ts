// Génération de fichiers Excel pour l'export

import * as XLSX from 'xlsx';
import { ExportRow } from './csv';

/**
 * Génère un fichier Excel à partir des données d'export
 */
export function generateExcel(data: ExportRow[]): ArrayBuffer {
  // Créer une feuille de calcul
  const worksheet = XLSX.utils.json_to_sheet(data);

  // Formatage des colonnes (largeur)
  worksheet['!cols'] = [
    { wch: 10 },  // Code INS
    { wch: 25 },  // Commune
    { wch: 15 },  // Province
    { wch: 18 },  // Score Opportunité
    { wch: 18 },  // Nb Certificats
    { wch: 15 },  // Nb F+G
    { wch: 12 },  // % F+G
    { wch: 22 },  // E_spec
    { wch: 12 },  // % Maisons
    { wch: 18 },  // % Mazout
    { wch: 25 },  // % Avant 1945
  ];

  // Créer le workbook
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Communes');

  // Générer le buffer comme ArrayBuffer
  const buffer = XLSX.write(workbook, { type: 'array', bookType: 'xlsx' }) as number[];

  return new Uint8Array(buffer).buffer;
}

/**
 * Transforme les données de communes en format d'export
 */
export function transformToExportFormat(communes: CommuneData[]): ExportRow[] {
  return communes.map((c) => ({
    'Code INS': c.codeIns,
    Commune: c.nom,
    Province: c.province,
    'Score Opportunité': c.scoreGlobal,
    'Nb Certificats PEB': c.nbCertificatsTotal,
    'Nb Labels F+G': c.nbLabelsFG,
    '% Labels F+G': (c.pctLabelsFG || 0).toFixed(1),
    'E_spec moyen (kWh/m²/an)': c.eSpecMoyen ? c.eSpecMoyen.toFixed(1) : 'N/A',
    '% Maisons': (c.pctMaisons || 0).toFixed(1),
    '% Chauffage Mazout': (c.pctChauffageMazout || 0).toFixed(1),
    '% Constructions avant 1945': (c.pctAvant1945 || 0).toFixed(1),
  }));
}

interface CommuneData {
  codeIns: string;
  nom: string;
  province: string;
  scoreGlobal: number;
  nbCertificatsTotal: number;
  nbLabelsFG: number;
  pctLabelsFG?: number;
  eSpecMoyen?: number;
  pctMaisons?: number;
  pctChauffageMazout?: number;
  pctAvant1945?: number;
}
