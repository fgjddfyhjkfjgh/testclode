'use client';

import React from 'react';
import {
  PrimeCalculation,
  REGION_LABELS,
  UNIT_LABELS,
} from '@/types';
import { formatCurrency, formatPercentage, formatDate, cn } from '@/lib/utils';
import { generatePDF } from '@/lib/pdf-export';
import { OFFICIAL_PORTALS, ZERO_INTEREST_LOANS } from '@/data/baremes';

interface ResultsStepProps {
  calculation: PrimeCalculation;
  onReset: () => void;
  onPrev: () => void;
}

export default function ResultsStep({
  calculation,
  onReset,
  onPrev,
}: ResultsStepProps) {
  const [isExporting, setIsExporting] = React.useState(false);

  const handleExportPDF = () => {
    setIsExporting(true);
    try {
      generatePDF(calculation);
    } catch (error) {
      console.error('Erreur lors de l\'export PDF:', error);
      alert('Une erreur est survenue lors de la génération du PDF.');
    } finally {
      setIsExporting(false);
    }
  };

  const { regionalResult, grdPrimes, summary } = calculation;
  const portal = OFFICIAL_PORTALS[calculation.property.region];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Résultats de votre estimation
        </h2>
        <p className="text-gray-600">
          Voici le détail des primes auxquelles vous pourriez prétendre.
        </p>
      </div>

      {/* Carte principale des résultats */}
      <div className="result-card">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <span
              className={cn(
                'inline-block px-3 py-1 rounded-full text-sm font-medium border mb-2',
                calculation.property.region === 'FL' && 'region-flanders',
                calculation.property.region === 'WL' && 'region-wallonia',
                calculation.property.region === 'BXL' && 'region-brussels'
              )}
            >
              {REGION_LABELS[calculation.property.region]}
            </span>
            <h3 className="text-xl font-bold text-gray-900">
              {regionalResult.programName}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Prime estimée</p>
            <p className="text-3xl font-bold text-green-600">
              {formatCurrency(summary.totalRegionalPrimes)}
            </p>
          </div>
        </div>

        {/* Statut du programme */}
        {!regionalResult.isActive && (
          <div className="warning-banner mb-4">
            <div className="flex items-start">
              <span className="text-amber-500 mr-2">⚠️</span>
              <div>
                <p className="font-medium text-amber-800">Programme actuellement suspendu</p>
                <p className="text-sm text-amber-700">
                  Les montants affichés sont indicatifs. Consultez le portail officiel pour les mises à jour.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Détail des primes par travail */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-green-200">
                <th className="text-left py-2 px-2">Travaux</th>
                <th className="text-right py-2 px-2">Quantité</th>
                <th className="text-right py-2 px-2">€/unité</th>
                <th className="text-right py-2 px-2">Prime</th>
              </tr>
            </thead>
            <tbody>
              {regionalResult.details.map((detail, index) => (
                <tr key={index} className="border-b border-green-100">
                  <td className="py-2 px-2">{detail.workLabel}</td>
                  <td className="text-right py-2 px-2">
                    {detail.quantity} {UNIT_LABELS[detail.unit]}
                  </td>
                  <td className="text-right py-2 px-2">
                    {formatCurrency(detail.unitAmount)}
                  </td>
                  <td className="text-right py-2 px-2 font-medium">
                    {formatCurrency(detail.totalAmount)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-bold">
                <td colSpan={3} className="text-right py-2 px-2">
                  Total primes régionales
                </td>
                <td className="text-right py-2 px-2 text-green-700">
                  {formatCurrency(summary.totalRegionalPrimes)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Conditions */}
        {regionalResult.conditions.length > 0 && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="font-medium text-blue-800 mb-2">Conditions :</p>
            <ul className="text-sm text-blue-700 space-y-1">
              {regionalResult.conditions.map((condition, index) => (
                <li key={index}>• {condition}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Avertissements */}
        {regionalResult.warnings.length > 0 && (
          <div className="mt-4 p-3 bg-amber-50 rounded-lg">
            <p className="font-medium text-amber-800 mb-2">À noter :</p>
            <ul className="text-sm text-amber-700 space-y-1">
              {regionalResult.warnings.map((warning, index) => (
                <li key={index}>• {warning}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Primes GRD */}
      {grdPrimes.length > 0 && (
        <div className="card">
          <h3 className="font-bold text-gray-900 mb-4">
            Primes Gestionnaire de Réseau (GRD)
          </h3>
          <div className="space-y-3">
            {grdPrimes.map((prime, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-2 border-b border-gray-100"
              >
                <div>
                  <p className="font-medium">{prime.grdName}</p>
                  <p className="text-sm text-gray-500">
                    {calculation.works.find((w) => w.type === prime.workType)
                      ? REGION_LABELS[calculation.property.region]
                      : ''}
                  </p>
                </div>
                <span className="font-medium text-green-600">
                  +{formatCurrency(prime.amount)}
                </span>
              </div>
            ))}
            <div className="flex justify-between items-center pt-2 font-bold">
              <span>Total primes GRD</span>
              <span className="text-green-600">
                {formatCurrency(summary.totalGrdPrimes)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Synthèse financière */}
      <div className="card bg-gradient-to-br from-gray-50 to-gray-100">
        <h3 className="font-bold text-gray-900 mb-4">Synthèse financière</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Coût total estimé (HTVA)</span>
            <span>{formatCurrency(summary.totalEstimatedCost)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">TVA 6% (rénovation)</span>
            <span>{formatCurrency(summary.vatAmount)}</span>
          </div>
          <div className="flex justify-between font-medium border-t border-gray-300 pt-2">
            <span>Total TTC</span>
            <span>{formatCurrency(summary.totalWithVat)}</span>
          </div>
          <div className="flex justify-between text-green-600">
            <span>Primes régionales</span>
            <span>-{formatCurrency(summary.totalRegionalPrimes)}</span>
          </div>
          {summary.totalGrdPrimes > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Primes GRD</span>
              <span>-{formatCurrency(summary.totalGrdPrimes)}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-xl border-t-2 border-gray-400 pt-3 mt-3">
            <span>Reste à charge</span>
            <span className="text-blue-600">
              {formatCurrency(summary.remainingCost)}
            </span>
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>Économie réalisée</span>
            <span>{formatPercentage(summary.savingsPercentage)}</span>
          </div>
        </div>
      </div>

      {/* Prêts à taux zéro (Wallonie) */}
      {calculation.property.region === 'WL' && (
        <div className="card border-2 border-purple-200 bg-purple-50">
          <h3 className="font-bold text-purple-900 mb-4">
            Prêts à taux zéro disponibles
          </h3>
          <div className="space-y-3">
            {ZERO_INTEREST_LOANS.map((loan) => (
              <div
                key={loan.name}
                className="bg-white rounded-lg p-3 border border-purple-100"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-purple-900">{loan.name}</p>
                    <p className="text-sm text-purple-600">
                      Jusqu&apos;à {loan.maxAmount.toLocaleString('fr-BE')}€ sur{' '}
                      {loan.maxDurationYears} ans
                    </p>
                  </div>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    {loan.rate}% intérêt
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Portail officiel */}
      <div className="card bg-blue-50 border-blue-200">
        <h3 className="font-bold text-blue-900 mb-2">Prochaines étapes</h3>
        <p className="text-blue-700 mb-4">
          Pour soumettre votre demande de prime, rendez-vous sur le portail
          officiel :
        </p>
        <a
          href={portal.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
        >
          {portal.name} →
        </a>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <button type="button" onClick={onPrev} className="btn-secondary">
          <span className="mr-2">←</span>
          Modifier mes données
        </button>
        <button
          type="button"
          onClick={handleExportPDF}
          disabled={isExporting}
          className="btn-success flex-1"
        >
          {isExporting ? 'Génération...' : '📄 Télécharger le PDF'}
        </button>
        <button type="button" onClick={onReset} className="btn-primary">
          Nouveau calcul
        </button>
      </div>

      {/* Disclaimer */}
      <div className="text-xs text-gray-500 text-center mt-6 p-4 bg-gray-50 rounded-lg">
        <p>
          <strong>Avertissement :</strong> Cette estimation est fournie à titre
          indicatif uniquement. Les montants réels dépendent des conditions
          d&apos;éligibilité vérifiées par l&apos;administration. Barèmes utilisés en
          date du {formatDate(new Date())}. Consultez les sources officielles pour
          les informations les plus récentes.
        </p>
      </div>
    </div>
  );
}
