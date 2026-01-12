// Client API ODWB (Open Data Wallonie-Bruxelles)

import { ODWBRecord, ODWBResponse, CommuneStats } from './types';

const ODWB_BASE_URL = 'https://www.odwb.be/api/explore/v2.1';
const DATASET_EXISTANT = 'peb-certification-residentielle-batiment-existant';

export class ODWBClient {
  private apiKey?: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey;
  }

  /**
   * Récupère tous les enregistrements PEB depuis l'API ODWB
   * avec pagination automatique
   */
  async fetchAllRecords(
    dataset: string = DATASET_EXISTANT,
    filters?: Record<string, string>
  ): Promise<ODWBRecord[]> {
    const allRecords: ODWBRecord[] = [];
    let offset = 0;
    const limit = 100; // Maximum autorisé par l'API
    let hasMore = true;

    while (hasMore) {
      const params = new URLSearchParams({
        limit: limit.toString(),
        offset: offset.toString(),
      });

      if (filters) {
        const whereClause = Object.entries(filters)
          .map(([key, value]) => `${key}='${value}'`)
          .join(' AND ');
        params.set('where', whereClause);
      }

      if (this.apiKey) {
        params.set('apikey', this.apiKey);
      }

      const url = `${ODWB_BASE_URL}/catalog/datasets/${dataset}/records?${params}`;

      try {
        const response = await fetch(url, {
          headers: { Accept: 'application/json' },
        });

        if (!response.ok) {
          throw new Error(`ODWB API error: ${response.status}`);
        }

        const data: ODWBResponse = await response.json();
        allRecords.push(...data.results);

        console.log(`Fetched ${allRecords.length} / ${data.total_count} records`);

        if (allRecords.length >= data.total_count) {
          hasMore = false;
        } else {
          offset += limit;
          // Pause pour respecter les rate limits
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
      } catch (error) {
        console.error('ODWB fetch error:', error);
        throw error;
      }
    }

    return allRecords;
  }

  /**
   * Récupère un échantillon de données pour le développement
   */
  async fetchSampleRecords(limit: number = 1000): Promise<ODWBRecord[]> {
    const params = new URLSearchParams({
      limit: limit.toString(),
    });

    if (this.apiKey) {
      params.set('apikey', this.apiKey);
    }

    const url = `${ODWB_BASE_URL}/catalog/datasets/${DATASET_EXISTANT}/records?${params}`;

    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`ODWB API error: ${response.status}`);
    }

    const data: ODWBResponse = await response.json();
    return data.results;
  }

  /**
   * Agrège les données de certificats PEB par commune
   */
  aggregateByCommune(records: ODWBRecord[]): Map<string, CommuneStats> {
    const statsMap = new Map<string, CommuneStats>();

    for (const record of records) {
      const codeIns = record.code_ins;

      if (!statsMap.has(codeIns)) {
        statsMap.set(codeIns, {
          code_ins: codeIns,
          nom: record.commune,
          province: record.province,
          nb_certificats_total: 0,
          labels: {
            'A++': 0,
            'A+': 0,
            A: 0,
            B: 0,
            C: 0,
            D: 0,
            E: 0,
            F: 0,
            G: 0,
          },
          e_spec_values: [],
          types_batiment: {},
          types_chauffage: {},
          periodes_construction: {},
        });
      }

      const stats = statsMap.get(codeIns)!;
      stats.nb_certificats_total++;

      if (record.label_peb in stats.labels) {
        stats.labels[record.label_peb]++;
      }

      if (record.e_spec && !isNaN(record.e_spec)) {
        stats.e_spec_values.push(record.e_spec);
      }

      if (record.type_batiment) {
        stats.types_batiment[record.type_batiment] =
          (stats.types_batiment[record.type_batiment] || 0) + 1;
      }

      if (record.type_chauffage) {
        stats.types_chauffage[record.type_chauffage] =
          (stats.types_chauffage[record.type_chauffage] || 0) + 1;
      }

      if (record.annee_construction) {
        stats.periodes_construction[record.annee_construction] =
          (stats.periodes_construction[record.annee_construction] || 0) + 1;
      }
    }

    return statsMap;
  }
}

// Export singleton pour utilisation simple
export const odwbClient = new ODWBClient(process.env.ODWB_API_KEY);
