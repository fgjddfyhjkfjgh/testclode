'use client';

import { useState, useCallback } from 'react';
import { MapContainer } from './components/MapContainer';
import { FilterPanel } from './components/FilterPanel';
import { LegendPanel } from './components/LegendPanel';
import { StatsPanel } from './components/StatsPanel';
import { ExportModal } from './components/ExportModal';
import { CommuneProperties, FilterState, DEFAULT_FILTERS } from '@/lib/odwb/types';

export default function CartePage() {
  const [selectedCommune, setSelectedCommune] = useState<CommuneProperties | null>(null);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [colorMetric, setColorMetric] = useState<'score' | 'pct_fg'>('score');
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const handleCommuneSelect = useCallback((commune: CommuneProperties | null) => {
    setSelectedCommune(commune);
  }, []);

  const handleFilterChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
  }, []);

  const handleExport = useCallback(() => {
    setIsExportModalOpen(true);
  }, []);

  const handleViewDetails = useCallback(() => {
    if (selectedCommune) {
      // Ouvrir une modal de détails ou naviguer vers une page de détails
      console.log('View details for:', selectedCommune.code_ins);
      // Pour l'instant, on affiche juste les données dans la console
      // En production, on pourrait ouvrir une modal avec des graphiques détaillés
    }
  }, [selectedCommune]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                HeatMap Rénovation Wallonie
              </h1>
              <p className="text-sm text-gray-500">
                Carte thermique des opportunités HVAC
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Exporter
            </button>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Carte */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="relative h-[600px]">
                <MapContainer
                  geojsonUrl="/geojson/wallonie-communes.geojson"
                  onCommuneSelect={handleCommuneSelect}
                  filters={filters}
                  colorMetric={colorMetric}
                />
                <FilterPanel onFilterChange={handleFilterChange} />
                <LegendPanel
                  colorMetric={colorMetric}
                  onMetricChange={setColorMetric}
                />
              </div>
            </div>

            {/* Résumé */}
            <div className="mt-4 bg-white rounded-lg shadow p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">262</p>
                    <p className="text-xs text-gray-500">Communes</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">960K</p>
                    <p className="text-xs text-gray-500">Logements F/G</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">62%</p>
                    <p className="text-xs text-gray-500">Taux moyen F/G</p>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  Données: ODWB - Mise à jour hebdomadaire
                </div>
              </div>
            </div>
          </div>

          {/* Panel latéral */}
          <div className="lg:col-span-1">
            <StatsPanel
              commune={selectedCommune}
              onExport={handleExport}
              onViewDetails={handleViewDetails}
            />

            {/* Info box */}
            <div className="mt-4 bg-blue-50 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                À propos des données
              </h4>
              <p className="text-sm text-blue-700">
                Les données proviennent du portail Open Data Wallonie-Bruxelles (ODWB)
                et sont agrégées au niveau communal. Le score d&apos;opportunité combine
                la densité de labels F/G, le volume absolu, le pouvoir d&apos;achat et
                le potentiel de primes.
              </p>
            </div>

            {/* Legend info */}
            <div className="mt-4 bg-white rounded-lg shadow p-4">
              <h4 className="font-semibold text-gray-800 mb-3">
                Comment interpréter les scores ?
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-700">Score 70-100</p>
                    <p className="text-gray-500">
                      Zone à très fort potentiel - Priorité de prospection
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-700">Score 50-70</p>
                    <p className="text-gray-500">
                      Zone à potentiel modéré - Opportunités ciblées
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-700">Score 0-50</p>
                    <p className="text-gray-500">
                      Zone à faible potentiel - Marché plus mature
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Export Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        selectedCommune={selectedCommune}
      />
    </div>
  );
}
