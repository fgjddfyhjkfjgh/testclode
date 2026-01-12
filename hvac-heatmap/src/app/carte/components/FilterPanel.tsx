'use client';

import { useState } from 'react';
import {
  FilterState,
  DEFAULT_FILTERS,
  LABEL_OPTIONS,
  TYPE_BATIMENT_OPTIONS,
  PERIODE_OPTIONS,
  CHAUFFAGE_OPTIONS,
} from '@/lib/odwb/types';

interface FilterPanelProps {
  onFilterChange: (filters: FilterState) => void;
}

export function FilterPanel({ onFilterChange }: FilterPanelProps) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [isExpanded, setIsExpanded] = useState(true);

  const handleLabelToggle = (label: string) => {
    setFilters((prev) => ({
      ...prev,
      labels: prev.labels.includes(label)
        ? prev.labels.filter((l) => l !== label)
        : [...prev.labels, label],
    }));
  };

  const handleCheckboxChange = (
    field: 'typeBatiment' | 'periodeConstruction' | 'typeChauffage',
    value: string
  ) => {
    setFilters((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((v) => v !== value)
        : [...prev[field], value],
    }));
  };

  const handleApply = () => {
    onFilterChange(filters);
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    onFilterChange(DEFAULT_FILTERS);
  };

  return (
    <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 w-72 max-h-[80vh] overflow-y-auto z-20">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-800">Filtres</h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gray-500 hover:text-gray-700 w-6 h-6 flex items-center justify-center"
        >
          {isExpanded ? '−' : '+'}
        </button>
      </div>

      {isExpanded && (
        <>
          {/* Section Labels PEB */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Labels PEB ciblés
            </label>
            <div className="flex flex-wrap gap-1">
              {LABEL_OPTIONS.map((label) => (
                <button
                  key={label}
                  onClick={() => handleLabelToggle(label)}
                  className={`px-2 py-1 text-xs rounded transition-colors ${
                    filters.labels.includes(label)
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Sélectionnez les labels à visualiser
            </p>
          </div>

          {/* Section Type de bâtiment */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type de bâtiment
            </label>
            {TYPE_BATIMENT_OPTIONS.map((option) => (
              <label key={option.value} className="flex items-center mb-1">
                <input
                  type="checkbox"
                  checked={filters.typeBatiment.includes(option.value)}
                  onChange={() =>
                    handleCheckboxChange('typeBatiment', option.value)
                  }
                  className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-600">{option.label}</span>
              </label>
            ))}
          </div>

          {/* Section Période de construction */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Période de construction
            </label>
            {PERIODE_OPTIONS.map((option) => (
              <label key={option.value} className="flex items-center mb-1">
                <input
                  type="checkbox"
                  checked={filters.periodeConstruction.includes(option.value)}
                  onChange={() =>
                    handleCheckboxChange('periodeConstruction', option.value)
                  }
                  className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-600">{option.label}</span>
              </label>
            ))}
          </div>

          {/* Section Type de chauffage */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type de chauffage actuel
            </label>
            {CHAUFFAGE_OPTIONS.map((option) => (
              <label key={option.value} className="flex items-center mb-1">
                <input
                  type="checkbox"
                  checked={filters.typeChauffage.includes(option.value)}
                  onChange={() =>
                    handleCheckboxChange('typeChauffage', option.value)
                  }
                  className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-600">{option.label}</span>
              </label>
            ))}
          </div>

          {/* Section Score opportunité */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Score opportunité minimum
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={filters.scoreMin}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  scoreMin: parseInt(e.target.value),
                }))
              }
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>0</span>
              <span className="font-medium text-blue-600">
                {filters.scoreMin}
              </span>
              <span>100</span>
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={handleApply}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 text-sm font-medium transition-colors"
            >
              Appliquer
            </button>
            <button
              onClick={handleReset}
              className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded hover:bg-gray-200 text-sm transition-colors"
            >
              Réinitialiser
            </button>
          </div>
        </>
      )}
    </div>
  );
}
