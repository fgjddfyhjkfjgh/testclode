'use client';

import React from 'react';
import {
  PropertyInfo,
  PropertyType,
  ConstructionPeriod,
  OccupancyStatus,
  EpcLabel,
  PROPERTY_TYPE_LABELS,
  CONSTRUCTION_PERIOD_LABELS,
  OCCUPANCY_STATUS_LABELS,
  REGION_LABELS,
  Region,
} from '@/types';
import { getRegionFromPostalCode, isValidPostalCode, cn } from '@/lib/utils';

interface PropertyStepProps {
  data: Partial<PropertyInfo>;
  onChange: (data: Partial<PropertyInfo>) => void;
  onNext: () => void;
}

export default function PropertyStep({ data, onChange, onNext }: PropertyStepProps) {
  const [postalCodeError, setPostalCodeError] = React.useState<string | null>(null);

  const handlePostalCodeChange = (value: string) => {
    // Ne garder que les chiffres
    const cleanValue = value.replace(/\D/g, '').slice(0, 4);
    onChange({ ...data, postalCode: cleanValue });

    if (cleanValue.length === 4) {
      if (!isValidPostalCode(cleanValue)) {
        setPostalCodeError('Code postal invalide');
        onChange({ ...data, postalCode: cleanValue, region: undefined });
      } else {
        const region = getRegionFromPostalCode(cleanValue);
        if (region) {
          setPostalCodeError(null);
          onChange({ ...data, postalCode: cleanValue, region });
        } else {
          setPostalCodeError('Code postal non reconnu');
          onChange({ ...data, postalCode: cleanValue, region: undefined });
        }
      }
    } else {
      setPostalCodeError(null);
      onChange({ ...data, postalCode: cleanValue, region: undefined });
    }
  };

  const isValid =
    data.postalCode?.length === 4 &&
    data.region &&
    data.propertyType &&
    data.constructionPeriod &&
    data.occupancyStatus;

  const getRegionBadgeClass = (region: Region) => {
    switch (region) {
      case 'FL':
        return 'region-flanders';
      case 'WL':
        return 'region-wallonia';
      case 'BXL':
        return 'region-brussels';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Caractéristiques du bien
        </h2>
        <p className="text-gray-600">
          Renseignez les informations de base sur le logement à rénover.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Code postal */}
        <div>
          <label htmlFor="postalCode" className="form-label">
            Code postal <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              id="postalCode"
              value={data.postalCode || ''}
              onChange={(e) => handlePostalCodeChange(e.target.value)}
              placeholder="1000"
              className={cn(
                'form-input',
                postalCodeError && 'border-red-500 focus:ring-red-500'
              )}
              maxLength={4}
            />
            {data.region && (
              <span
                className={cn(
                  'absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 rounded text-xs font-medium border',
                  getRegionBadgeClass(data.region)
                )}
              >
                {REGION_LABELS[data.region]}
              </span>
            )}
          </div>
          {postalCodeError && (
            <p className="mt-1 text-sm text-red-500">{postalCodeError}</p>
          )}
          {data.region && !postalCodeError && (
            <p className="mt-1 text-sm text-green-600">
              Région détectée : {REGION_LABELS[data.region]}
            </p>
          )}
        </div>

        {/* Type de bien */}
        <div>
          <label htmlFor="propertyType" className="form-label">
            Type de bien <span className="text-red-500">*</span>
          </label>
          <select
            id="propertyType"
            value={data.propertyType || ''}
            onChange={(e) =>
              onChange({ ...data, propertyType: e.target.value as PropertyType })
            }
            className="form-select"
          >
            <option value="">Sélectionnez...</option>
            {Object.entries(PROPERTY_TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {/* Année de construction */}
        <div>
          <label htmlFor="constructionPeriod" className="form-label">
            Année de construction <span className="text-red-500">*</span>
          </label>
          <select
            id="constructionPeriod"
            value={data.constructionPeriod || ''}
            onChange={(e) =>
              onChange({
                ...data,
                constructionPeriod: e.target.value as ConstructionPeriod,
              })
            }
            className="form-select"
          >
            <option value="">Sélectionnez...</option>
            {Object.entries(CONSTRUCTION_PERIOD_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {/* Statut d'occupation */}
        <div>
          <label htmlFor="occupancyStatus" className="form-label">
            Statut d&apos;occupation <span className="text-red-500">*</span>
          </label>
          <select
            id="occupancyStatus"
            value={data.occupancyStatus || ''}
            onChange={(e) =>
              onChange({
                ...data,
                occupancyStatus: e.target.value as OccupancyStatus,
              })
            }
            className="form-select"
          >
            <option value="">Sélectionnez...</option>
            {Object.entries(OCCUPANCY_STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {/* Surface habitable (optionnel) */}
        <div>
          <label htmlFor="livingArea" className="form-label">
            Surface habitable (m²) <span className="text-gray-400">optionnel</span>
          </label>
          <input
            type="number"
            id="livingArea"
            value={data.livingArea || ''}
            onChange={(e) =>
              onChange({
                ...data,
                livingArea: e.target.value ? parseInt(e.target.value) : undefined,
              })
            }
            placeholder="120"
            min={20}
            max={1000}
            className="form-input"
          />
        </div>

        {/* Label PEB actuel (optionnel) */}
        <div>
          <label htmlFor="currentEpcLabel" className="form-label">
            Label PEB actuel <span className="text-gray-400">optionnel</span>
          </label>
          <select
            id="currentEpcLabel"
            value={data.currentEpcLabel || ''}
            onChange={(e) =>
              onChange({
                ...data,
                currentEpcLabel: e.target.value as EpcLabel || undefined,
              })
            }
            className="form-select"
          >
            <option value="">Inconnu</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="F">F</option>
            <option value="G">G</option>
          </select>
        </div>
      </div>

      {/* Info région spécifique */}
      {data.region === 'BXL' && (
        <div className="warning-banner">
          <div className="flex items-start">
            <span className="text-amber-500 mr-2">⚠️</span>
            <div>
              <p className="font-medium text-amber-800">
                Attention : Primes Renolution suspendues
              </p>
              <p className="text-sm text-amber-700 mt-1">
                En raison de l&apos;absence de gouvernement régional à Bruxelles, les
                primes Renolution sont actuellement suspendues. Les montants
                affichés seront indicatifs.
              </p>
            </div>
          </div>
        </div>
      )}

      {data.constructionPeriod === 'after_2012' && data.region === 'BXL' && (
        <div className="warning-banner">
          <div className="flex items-start">
            <span className="text-amber-500 mr-2">⚠️</span>
            <p className="text-amber-700">
              Les primes Renolution à Bruxelles nécessitent un bâtiment de plus de
              10 ans. Votre bien pourrait ne pas être éligible.
            </p>
          </div>
        </div>
      )}

      {/* Bouton suivant */}
      <div className="flex justify-end pt-4">
        <button
          type="button"
          onClick={onNext}
          disabled={!isValid}
          className="btn-primary"
        >
          Continuer
          <span className="ml-2">→</span>
        </button>
      </div>
    </div>
  );
}
