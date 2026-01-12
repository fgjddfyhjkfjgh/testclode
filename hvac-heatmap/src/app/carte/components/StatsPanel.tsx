'use client';

import { CommuneProperties } from '@/lib/odwb/types';

interface StatsPanelProps {
  commune: CommuneProperties | null;
  onExport: () => void;
  onViewDetails: () => void;
}

export function StatsPanel({
  commune,
  onExport,
  onViewDetails,
}: StatsPanelProps) {
  if (!commune) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-4">
        <div className="text-center text-gray-500 py-8">
          <svg
            className="w-12 h-12 mx-auto mb-3 text-gray-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
            />
          </svg>
          <p className="text-sm">
            Cliquez sur une commune pour voir ses statistiques
          </p>
        </div>
      </div>
    );
  }

  const pctFG = commune.pct_labels_fg;
  const scoreColor =
    commune.score_opportunite >= 70
      ? 'text-red-600'
      : commune.score_opportunite >= 50
        ? 'text-orange-500'
        : 'text-blue-600';

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-lg text-gray-900">{commune.nom}</h3>
          <p className="text-sm text-gray-500">{commune.province}</p>
        </div>
        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
          {commune.code_ins}
        </span>
      </div>

      {/* Score d'opportunité */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-gray-700">
            Score opportunité
          </span>
          <span className={`text-lg font-bold ${scoreColor}`}>
            {commune.score_opportunite}/100
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className={`h-2.5 rounded-full ${
              commune.score_opportunite >= 70
                ? 'bg-red-500'
                : commune.score_opportunite >= 50
                  ? 'bg-orange-400'
                  : 'bg-blue-500'
            }`}
            style={{ width: `${commune.score_opportunite}%` }}
          />
        </div>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gray-50 rounded p-2">
          <p className="text-xs text-gray-500">Certificats PEB</p>
          <p className="font-semibold text-gray-900">
            {commune.nb_certificats.toLocaleString('fr-BE')}
          </p>
        </div>
        <div className="bg-gray-50 rounded p-2">
          <p className="text-xs text-gray-500">Labels F+G</p>
          <p className="font-semibold text-red-600">
            {commune.nb_labels_fg.toLocaleString('fr-BE')} ({pctFG.toFixed(1)}%)
          </p>
        </div>
        <div className="bg-gray-50 rounded p-2">
          <p className="text-xs text-gray-500">E_spec moyen</p>
          <p className="font-semibold text-gray-900">
            {commune.e_spec_moyen.toFixed(0)} kWh/m²/an
          </p>
        </div>
        <div className="bg-gray-50 rounded p-2">
          <p className="text-xs text-gray-500">% Maisons</p>
          <p className="font-semibold text-gray-900">
            {commune.pct_maisons.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Indicateurs supplémentaires */}
      <div className="mb-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Chauffage mazout</span>
          <span className="font-medium">
            {commune.pct_chauffage_mazout.toFixed(1)}%
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Constructions avant 1945</span>
          <span className="font-medium">
            {commune.pct_avant_1945.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Boutons d'action */}
      <div className="flex gap-2">
        <button
          onClick={onExport}
          className="flex-1 flex items-center justify-center gap-1 bg-blue-600 text-white py-2 px-3 rounded hover:bg-blue-700 text-sm font-medium transition-colors"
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
        <button
          onClick={onViewDetails}
          className="flex-1 flex items-center justify-center gap-1 bg-gray-100 text-gray-700 py-2 px-3 rounded hover:bg-gray-200 text-sm font-medium transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          Détails
        </button>
      </div>
    </div>
  );
}
