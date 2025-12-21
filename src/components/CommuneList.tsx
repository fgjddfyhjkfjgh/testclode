'use client';

import { useState, useEffect } from 'react';
import CommuneCard from './CommuneCard';
import FilterBar from './FilterBar';
import type { CommuneStats } from '@/lib/types';

export default function CommuneList() {
  const [communes, setCommunes] = useState<CommuneStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(false);
  const [province, setProvince] = useState('Toutes');
  const [sort, setSort] = useState('potentiel');
  const [offset, setOffset] = useState(0);

  const limit = 20;

  const fetchCommunes = async (reset = false) => {
    setLoading(true);
    try {
      const currentOffset = reset ? 0 : offset;
      const params = new URLSearchParams({
        province,
        sort,
        limit: limit.toString(),
        offset: currentOffset.toString(),
      });

      const response = await fetch(`/api/communes?${params}`);
      const data = await response.json();

      if (reset) {
        setCommunes(data.communes);
        setOffset(limit);
      } else {
        setCommunes([...communes, ...data.communes]);
        setOffset(currentOffset + limit);
      }

      setHasMore(data.hasMore);
    } catch (error) {
      console.error('Error fetching communes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunes(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [province, sort]);

  const handleLoadMore = () => {
    fetchCommunes(false);
  };

  return (
    <div className="space-y-8">
      <FilterBar
        province={province}
        sort={sort}
        onProvinceChange={(p) => {
          setProvince(p);
          setOffset(0);
        }}
        onSortChange={(s) => {
          setSort(s);
          setOffset(0);
        }}
      />

      {loading && communes.length === 0 ? (
        <div className="text-center py-12">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          <p className="mt-4 text-slate-600">Chargement des communes...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {communes.map((commune) => (
              <CommuneCard key={commune.codeIns} commune={commune} />
            ))}
          </div>

          {hasMore && (
            <div className="text-center">
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {loading ? 'Chargement...' : 'Charger plus'}
              </button>
            </div>
          )}

          {!loading && communes.length === 0 && (
            <div className="text-center py-12 text-slate-600">
              Aucune commune trouvée.
            </div>
          )}
        </>
      )}
    </div>
  );
}
