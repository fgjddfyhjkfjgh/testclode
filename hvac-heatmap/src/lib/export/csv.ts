// Génération de fichiers CSV pour l'export

export interface ExportRow {
  'Code INS': string;
  Commune: string;
  Province: string;
  'Score Opportunité': number;
  'Nb Certificats PEB': number;
  'Nb Labels F+G': number;
  '% Labels F+G': string;
  'E_spec moyen (kWh/m²/an)': number | string;
  '% Maisons': string;
  '% Chauffage Mazout': string;
  '% Constructions avant 1945': string;
}

/**
 * Génère un fichier CSV à partir des données d'export
 */
export function generateCSV(data: ExportRow[], separator: string = ';'): string {
  if (data.length === 0) {
    return '';
  }

  const headers = Object.keys(data[0]).join(separator);
  const rows = data.map((row) =>
    Object.values(row)
      .map((value) => {
        // Échapper les valeurs contenant le séparateur ou des guillemets
        const strValue = String(value);
        if (strValue.includes(separator) || strValue.includes('"') || strValue.includes('\n')) {
          return `"${strValue.replace(/"/g, '""')}"`;
        }
        return strValue;
      })
      .join(separator)
  );

  return [headers, ...rows].join('\n');
}

/**
 * Génère un nom de fichier avec horodatage
 */
export function generateFilename(prefix: string, extension: string): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  return `${prefix}-${timestamp}.${extension}`;
}
