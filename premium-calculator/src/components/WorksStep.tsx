'use client';

import React from 'react';
import {
  WorkItem,
  WorkType,
  WORK_TYPE_LABELS,
  WORK_UNITS,
  UNIT_LABELS,
} from '@/types';
import { WORK_CATEGORIES, DEFAULT_COSTS } from '@/data/baremes';
import { cn, formatCurrency } from '@/lib/utils';

interface WorksStepProps {
  data: WorkItem[];
  onChange: (data: WorkItem[]) => void;
  onNext: () => void;
  onPrev: () => void;
}

// Icônes pour chaque catégorie
const CATEGORY_ICONS: Record<string, string> = {
  insulation: '🏠',
  glazing: '🪟',
  heating: '🔥',
  ventilation: '💨',
  solar: '☀️',
  audit: '📋',
};

export default function WorksStep({
  data,
  onChange,
  onNext,
  onPrev,
}: WorksStepProps) {
  const [expandedCategories, setExpandedCategories] = React.useState<string[]>([
    'insulation',
    'heating',
  ]);

  const isWorkSelected = (type: WorkType) => {
    return data.some((w) => w.type === type);
  };

  const getWorkItem = (type: WorkType) => {
    return data.find((w) => w.type === type);
  };

  const toggleWork = (type: WorkType) => {
    if (isWorkSelected(type)) {
      onChange(data.filter((w) => w.type !== type));
    } else {
      const unit = WORK_UNITS[type];
      const defaultQuantity = unit === 'forfait' ? 1 : unit === 'kW' ? 6 : 50;
      onChange([
        ...data,
        {
          type,
          quantity: defaultQuantity,
          unit,
          estimatedCost: undefined,
        },
      ]);
    }
  };

  const updateWorkQuantity = (type: WorkType, quantity: number) => {
    onChange(
      data.map((w) =>
        w.type === type ? { ...w, quantity: Math.max(1, quantity) } : w
      )
    );
  };

  const updateWorkCost = (type: WorkType, cost: number | undefined) => {
    onChange(
      data.map((w) =>
        w.type === type ? { ...w, estimatedCost: cost } : w
      )
    );
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const getEstimatedCost = (type: WorkType, quantity: number) => {
    return DEFAULT_COSTS[type] * quantity;
  };

  const totalEstimatedCost = data.reduce((sum, work) => {
    return sum + (work.estimatedCost || getEstimatedCost(work.type, work.quantity));
  }, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Travaux envisagés
        </h2>
        <p className="text-gray-600">
          Sélectionnez les travaux que vous souhaitez réaliser et indiquez les
          quantités.
        </p>
      </div>

      {/* Catégories de travaux */}
      <div className="space-y-4">
        {WORK_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="border border-gray-200 rounded-lg overflow-hidden"
          >
            {/* En-tête de catégorie */}
            <button
              type="button"
              onClick={() => toggleCategory(category.id)}
              className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center">
                <span className="text-2xl mr-3">
                  {CATEGORY_ICONS[category.id]}
                </span>
                <span className="font-medium text-gray-900">{category.label}</span>
                {data.filter((w) => category.works.includes(w.type)).length > 0 && (
                  <span className="ml-2 bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">
                    {data.filter((w) => category.works.includes(w.type)).length}{' '}
                    sélectionné(s)
                  </span>
                )}
              </div>
              <span
                className={cn(
                  'transform transition-transform',
                  expandedCategories.includes(category.id) ? 'rotate-180' : ''
                )}
              >
                ▼
              </span>
            </button>

            {/* Travaux de la catégorie */}
            {expandedCategories.includes(category.id) && (
              <div className="p-4 space-y-3">
                {category.works.map((workType) => {
                  const isSelected = isWorkSelected(workType);
                  const workItem = getWorkItem(workType);
                  const unit = WORK_UNITS[workType];

                  return (
                    <div
                      key={workType}
                      className={cn(
                        'border rounded-lg p-4 transition-all',
                        isSelected
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      )}
                    >
                      <div className="flex items-start">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleWork(workType)}
                          className="mt-1 mr-3"
                        />
                        <div className="flex-1">
                          <label className="font-medium text-gray-900 cursor-pointer">
                            {WORK_TYPE_LABELS[workType]}
                          </label>

                          {/* Champs de quantité et coût si sélectionné */}
                          {isSelected && workItem && (
                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {/* Quantité */}
                              <div>
                                <label className="block text-sm text-gray-600 mb-1">
                                  {unit === 'forfait'
                                    ? 'Quantité'
                                    : unit === 'kW'
                                    ? 'Puissance (kW)'
                                    : 'Surface (m²)'}
                                </label>
                                <div className="flex items-center">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateWorkQuantity(
                                        workType,
                                        workItem.quantity - (unit === 'm2' ? 10 : 1)
                                      )
                                    }
                                    className="px-3 py-1 border border-gray-300 rounded-l hover:bg-gray-100"
                                  >
                                    -
                                  </button>
                                  <input
                                    type="number"
                                    value={workItem.quantity}
                                    onChange={(e) =>
                                      updateWorkQuantity(
                                        workType,
                                        parseInt(e.target.value) || 1
                                      )
                                    }
                                    className="w-20 text-center border-t border-b border-gray-300 py-1"
                                    min={1}
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateWorkQuantity(
                                        workType,
                                        workItem.quantity + (unit === 'm2' ? 10 : 1)
                                      )
                                    }
                                    className="px-3 py-1 border border-gray-300 rounded-r hover:bg-gray-100"
                                  >
                                    +
                                  </button>
                                  <span className="ml-2 text-gray-500">
                                    {UNIT_LABELS[unit]}
                                  </span>
                                </div>
                              </div>

                              {/* Coût estimé */}
                              <div>
                                <label className="block text-sm text-gray-600 mb-1">
                                  Coût estimé (€){' '}
                                  <span className="text-gray-400">optionnel</span>
                                </label>
                                <input
                                  type="number"
                                  value={workItem.estimatedCost || ''}
                                  onChange={(e) =>
                                    updateWorkCost(
                                      workType,
                                      e.target.value
                                        ? parseInt(e.target.value)
                                        : undefined
                                    )
                                  }
                                  placeholder={`~${formatCurrency(
                                    getEstimatedCost(workType, workItem.quantity)
                                  )}`}
                                  className="w-full px-3 py-1 border border-gray-300 rounded"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Résumé des travaux sélectionnés */}
      {data.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h3 className="font-medium text-gray-900 mb-3">
            Résumé des travaux sélectionnés
          </h3>
          <ul className="space-y-2">
            {data.map((work) => (
              <li key={work.type} className="flex justify-between text-sm">
                <span>
                  {WORK_TYPE_LABELS[work.type]} - {work.quantity}{' '}
                  {UNIT_LABELS[work.unit]}
                </span>
                <span className="text-gray-600">
                  ~{formatCurrency(work.estimatedCost || getEstimatedCost(work.type, work.quantity))}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-gray-300 flex justify-between font-medium">
            <span>Coût total estimé</span>
            <span>{formatCurrency(totalEstimatedCost)}</span>
          </div>
        </div>
      )}

      {/* Message si aucun travail sélectionné */}
      {data.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p>Sélectionnez au moins un type de travaux pour continuer.</p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <button type="button" onClick={onPrev} className="btn-secondary">
          <span className="mr-2">←</span>
          Retour
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={data.length === 0}
          className="btn-primary"
        >
          Calculer mes primes
          <span className="ml-2">→</span>
        </button>
      </div>
    </div>
  );
}
