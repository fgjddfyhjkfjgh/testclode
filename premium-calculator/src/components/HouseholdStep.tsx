'use client';

import React from 'react';
import {
  HouseholdInfo,
  Region,
  FlandersIncomeCategory,
  BrusselsIncomeCategory,
  FLANDERS_INCOME_LABELS,
  BRUSSELS_INCOME_LABELS,
} from '@/types';
import { cn } from '@/lib/utils';
import {
  WALLONIA_INCOME_THRESHOLD,
  WALLONIA_CHILD_DEDUCTION,
} from '@/data/baremes';

interface HouseholdStepProps {
  data: Partial<HouseholdInfo>;
  region: Region;
  onChange: (data: Partial<HouseholdInfo>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function HouseholdStep({
  data,
  region,
  onChange,
  onNext,
  onPrev,
}: HouseholdStepProps) {
  const [showIncomeField, setShowIncomeField] = React.useState(false);

  // Calculer le plafond ajusté pour la Wallonie
  const walloniaAdjustedThreshold =
    WALLONIA_INCOME_THRESHOLD -
    WALLONIA_CHILD_DEDUCTION * (data.dependentChildren || 0);

  const isValid = () => {
    switch (region) {
      case 'FL':
        return data.flandersCategory !== undefined;
      case 'WL':
        return data.annualIncome !== undefined || !showIncomeField;
      case 'BXL':
        return data.brusselsCategory !== undefined;
      default:
        return false;
    }
  };

  const renderFlandersForm = () => (
    <div className="space-y-4">
      <p className="text-gray-600 mb-4">
        Les primes Mijn VerbouwPremie en Flandre sont calculées selon 4 catégories
        de revenus. Sélectionnez votre catégorie basée sur votre revenu imposable
        conjoint.
      </p>

      <div className="space-y-3">
        {([4, 3, 2, 1] as FlandersIncomeCategory[]).map((category) => (
          <label
            key={category}
            className={cn(
              'checkbox-card flex items-start',
              data.flandersCategory === category && 'checkbox-card-selected'
            )}
          >
            <input
              type="radio"
              name="flandersCategory"
              value={category}
              checked={data.flandersCategory === category}
              onChange={() => onChange({ ...data, flandersCategory: category })}
              className="mt-1 mr-3"
            />
            <div>
              <span className="font-medium">{FLANDERS_INCOME_LABELS[category]}</span>
              <p className="text-sm text-gray-500 mt-1">
                {category === 4 && '100% du barème maximum'}
                {category === 3 && '~75% du barème'}
                {category === 2 && '~50% du barème'}
                {category === 1 && '~25% du barème'}
              </p>
            </div>
          </label>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
        <p className="text-sm text-blue-800">
          <span className="font-medium">💡 Conseil :</span> Le revenu imposable
          conjoint correspond à la somme des revenus imposables de tous les membres
          du ménage. Consultez votre avertissement-extrait de rôle pour le montant
          exact.
        </p>
      </div>
    </div>
  );

  const renderWalloniaForm = () => (
    <div className="space-y-4">
      <p className="text-gray-600 mb-4">
        En Wallonie, les primes sont accessibles si vos revenus ne dépassent pas le
        plafond. Ce plafond est réduit de 5.000€ par enfant à charge.
      </p>

      {/* Enfants à charge */}
      <div>
        <label htmlFor="dependentChildren" className="form-label">
          Nombre d&apos;enfants à charge
        </label>
        <select
          id="dependentChildren"
          value={data.dependentChildren || 0}
          onChange={(e) =>
            onChange({
              ...data,
              dependentChildren: parseInt(e.target.value),
            })
          }
          className="form-select"
        >
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <option key={n} value={n}>
              {n} enfant{n > 1 ? 's' : ''}
            </option>
          ))}
        </select>
      </div>

      {/* Déclaration conjointe */}
      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={data.jointTaxReturn || false}
            onChange={(e) =>
              onChange({ ...data, jointTaxReturn: e.target.checked })
            }
            className="mr-2"
          />
          <span>Déclaration fiscale conjointe</span>
        </label>
      </div>

      {/* Plafond calculé */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="font-medium text-green-800">
          Votre plafond de revenus :{' '}
          {walloniaAdjustedThreshold.toLocaleString('fr-BE')}€
        </p>
        <p className="text-sm text-green-700 mt-1">
          Plafond de base : {WALLONIA_INCOME_THRESHOLD.toLocaleString('fr-BE')}€
          {(data.dependentChildren || 0) > 0 &&
            ` - ${((data.dependentChildren || 0) * WALLONIA_CHILD_DEDUCTION).toLocaleString('fr-BE')}€ (${data.dependentChildren} enfant${(data.dependentChildren || 0) > 1 ? 's' : ''})`}
        </p>
      </div>

      {/* Option pour indiquer si revenus dans le plafond */}
      <div className="space-y-3 mt-4">
        <label
          className={cn(
            'checkbox-card flex items-start',
            !showIncomeField && data.annualIncome === undefined && 'checkbox-card-selected'
          )}
        >
          <input
            type="radio"
            name="incomeEligibility"
            checked={!showIncomeField}
            onChange={() => {
              setShowIncomeField(false);
              onChange({ ...data, annualIncome: walloniaAdjustedThreshold - 1 });
            }}
            className="mt-1 mr-3"
          />
          <div>
            <span className="font-medium">
              Mes revenus sont inférieurs à{' '}
              {walloniaAdjustedThreshold.toLocaleString('fr-BE')}€
            </span>
            <p className="text-sm text-gray-500">Je suis éligible aux primes</p>
          </div>
        </label>

        <label
          className={cn(
            'checkbox-card flex items-start',
            showIncomeField && 'checkbox-card-selected'
          )}
        >
          <input
            type="radio"
            name="incomeEligibility"
            checked={showIncomeField}
            onChange={() => setShowIncomeField(true)}
            className="mt-1 mr-3"
          />
          <div>
            <span className="font-medium">Je souhaite vérifier mon éligibilité</span>
            <p className="text-sm text-gray-500">
              Indiquer mon revenu pour une estimation précise
            </p>
          </div>
        </label>
      </div>

      {showIncomeField && (
        <div className="mt-4">
          <label htmlFor="annualIncome" className="form-label">
            Revenu imposable annuel (€)
          </label>
          <input
            type="number"
            id="annualIncome"
            value={data.annualIncome || ''}
            onChange={(e) =>
              onChange({
                ...data,
                annualIncome: e.target.value ? parseInt(e.target.value) : undefined,
              })
            }
            placeholder="Ex: 45000"
            className="form-input"
          />
          {data.annualIncome && data.annualIncome > walloniaAdjustedThreshold && (
            <p className="mt-2 text-amber-600">
              ⚠️ Vos revenus dépassent le plafond. Vous pourriez ne pas être éligible
              aux primes.
            </p>
          )}
        </div>
      )}
    </div>
  );

  const renderBrusselsForm = () => (
    <div className="space-y-4">
      <p className="text-gray-600 mb-4">
        Les primes Renolution à Bruxelles varient selon votre catégorie de revenus.
        Les bas revenus bénéficient d&apos;une majoration de 20%, tandis que les
        hauts revenus ont une réduction de 20%.
      </p>

      <div className="space-y-3">
        {(['low', 'medium', 'high'] as BrusselsIncomeCategory[]).map((category) => (
          <label
            key={category}
            className={cn(
              'checkbox-card flex items-start',
              data.brusselsCategory === category && 'checkbox-card-selected'
            )}
          >
            <input
              type="radio"
              name="brusselsCategory"
              value={category}
              checked={data.brusselsCategory === category}
              onChange={() => onChange({ ...data, brusselsCategory: category })}
              className="mt-1 mr-3"
            />
            <div>
              <span className="font-medium">{BRUSSELS_INCOME_LABELS[category]}</span>
              <p className="text-sm text-gray-500 mt-1">
                {category === 'low' && '+20% sur les barèmes'}
                {category === 'medium' && 'Barèmes standard'}
                {category === 'high' && '-20% sur les barèmes'}
              </p>
            </div>
          </label>
        ))}
      </div>

      {/* Enfants à charge */}
      <div className="mt-4">
        <label htmlFor="dependentChildren" className="form-label">
          Nombre d&apos;enfants à charge
        </label>
        <select
          id="dependentChildren"
          value={data.dependentChildren || 0}
          onChange={(e) =>
            onChange({
              ...data,
              dependentChildren: parseInt(e.target.value),
            })
          }
          className="form-select"
        >
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <option key={n} value={n}>
              {n} enfant{n > 1 ? 's' : ''}
            </option>
          ))}
        </select>
      </div>

      <div className="warning-banner mt-4">
        <div className="flex items-start">
          <span className="text-amber-500 mr-2">⚠️</span>
          <div>
            <p className="font-medium text-amber-800">Programme suspendu</p>
            <p className="text-sm text-amber-700 mt-1">
              Les primes Renolution sont actuellement suspendues. Les montants
              calculés sont indicatifs et basés sur les derniers barèmes connus.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Revenus du ménage
        </h2>
        <p className="text-gray-600">
          Les primes varient selon vos revenus. Nous ne demandons pas le montant
          exact pour respecter votre vie privée.
        </p>
      </div>

      {region === 'FL' && renderFlandersForm()}
      {region === 'WL' && renderWalloniaForm()}
      {region === 'BXL' && renderBrusselsForm()}

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <button type="button" onClick={onPrev} className="btn-secondary">
          <span className="mr-2">←</span>
          Retour
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!isValid()}
          className="btn-primary"
        >
          Continuer
          <span className="ml-2">→</span>
        </button>
      </div>
    </div>
  );
}
