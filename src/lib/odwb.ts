// Client API pour Open Data Wallonie-Bruxelles (ODWB)

import type { ODWBResponse, ODWBRecord } from './types';

const ODWB_API_URL = 'https://www.odwb.be/api/explore/v2.1/catalog/datasets/peb-certification-residentielle-batiment-existant/records';

export interface FetchODWBParams {
  limit?: number;
  offset?: number;
}

// Récupérer les certificats PEB depuis l'API ODWB
export async function fetchODWBRecords(params: FetchODWBParams = {}): Promise<ODWBResponse> {
  const { limit = 100, offset = 0 } = params;

  const url = new URL(ODWB_API_URL);
  url.searchParams.set('limit', limit.toString());
  url.searchParams.set('offset', offset.toString());

  try {
    const response = await fetch(url.toString(), {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`ODWB API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    return {
      total_count: data.total_count || 0,
      results: data.results || [],
    };
  } catch (error) {
    console.error('Error fetching ODWB records:', error);
    throw error;
  }
}

// Récupérer tous les certificats PEB avec pagination
export async function fetchAllODWBRecords(
  onProgress?: (current: number, total: number) => void
): Promise<ODWBRecord[]> {
  const allRecords: ODWBRecord[] = [];
  const limit = 100;
  let offset = 0;
  let totalCount = 0;

  // Première requête pour obtenir le total
  const firstBatch = await fetchODWBRecords({ limit, offset });
  totalCount = firstBatch.total_count;
  allRecords.push(...firstBatch.results);

  if (onProgress) {
    onProgress(allRecords.length, totalCount);
  }

  // Récupérer les autres pages
  while (allRecords.length < totalCount) {
    offset += limit;

    const batch = await fetchODWBRecords({ limit, offset });
    allRecords.push(...batch.results);

    if (onProgress) {
      onProgress(allRecords.length, totalCount);
    }

    // Si pas de résultats, on arrête
    if (batch.results.length === 0) break;
  }

  return allRecords;
}
