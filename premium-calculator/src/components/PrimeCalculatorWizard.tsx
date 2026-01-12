'use client';

import React from 'react';
import { PropertyInfo, HouseholdInfo, WorkItem, PrimeCalculation } from '@/types';
import { calculatePrimes } from '@/lib/calculator';
import ProgressIndicator from './ProgressIndicator';
import PropertyStep from './PropertyStep';
import HouseholdStep from './HouseholdStep';
import WorksStep from './WorksStep';
import ResultsStep from './ResultsStep';

const STEPS = [
  { label: 'Localisation', shortLabel: 'Lieu' },
  { label: 'Revenus', shortLabel: 'Revenus' },
  { label: 'Travaux', shortLabel: 'Travaux' },
  { label: 'Résultats', shortLabel: 'Primes' },
];

export default function PrimeCalculatorWizard() {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [propertyData, setPropertyData] = React.useState<Partial<PropertyInfo>>({});
  const [householdData, setHouseholdData] = React.useState<Partial<HouseholdInfo>>({
    dependentChildren: 0,
    jointTaxReturn: false,
  });
  const [worksData, setWorksData] = React.useState<WorkItem[]>([]);
  const [calculation, setCalculation] = React.useState<PrimeCalculation | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleNext = () => {
    setError(null);

    // Si on passe à l'étape des résultats, calculer les primes
    if (currentStep === 2) {
      try {
        const result = calculatePrimes(
          propertyData as PropertyInfo,
          householdData as HouseholdInfo,
          worksData
        );
        setCalculation(result);
      } catch (err) {
        setError('Une erreur est survenue lors du calcul. Veuillez réessayer.');
        console.error(err);
        return;
      }
    }

    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
  };

  const handlePrev = () => {
    setError(null);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleReset = () => {
    setCurrentStep(0);
    setPropertyData({});
    setHouseholdData({
      dependentChildren: 0,
      jointTaxReturn: false,
    });
    setWorksData([]);
    setCalculation(null);
    setError(null);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Calculateur de Primes Rénovation
        </h1>
        <p className="text-gray-600">
          Estimez vos primes pour la rénovation énergétique en Belgique
        </p>
      </div>

      {/* Progress indicator */}
      <div className="mb-8">
        <ProgressIndicator currentStep={currentStep} steps={STEPS} />
      </div>

      {/* Error message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {/* Main card */}
      <div className="card">
        {/* Step 1: Property */}
        {currentStep === 0 && (
          <PropertyStep
            data={propertyData}
            onChange={setPropertyData}
            onNext={handleNext}
          />
        )}

        {/* Step 2: Household */}
        {currentStep === 1 && propertyData.region && (
          <HouseholdStep
            data={householdData}
            region={propertyData.region}
            onChange={setHouseholdData}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}

        {/* Step 3: Works */}
        {currentStep === 2 && (
          <WorksStep
            data={worksData}
            onChange={setWorksData}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}

        {/* Step 4: Results */}
        {currentStep === 3 && calculation && (
          <ResultsStep
            calculation={calculation}
            onReset={handleReset}
            onPrev={handlePrev}
          />
        )}
      </div>

      {/* Footer info */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>
          Données basées sur les barèmes officiels 2025 des régions belges.
        </p>
        <p className="mt-1">
          Flandre (Mijn VerbouwPremie) • Wallonie (Primes Habitation) • Bruxelles (Renolution)
        </p>
      </div>
    </div>
  );
}
