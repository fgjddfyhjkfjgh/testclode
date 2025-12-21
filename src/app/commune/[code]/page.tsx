import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import PotentielBadge from '@/components/PotentielBadge';
import StatsChart from '@/components/StatsChart';
import ExportButton from '@/components/ExportButton';
import { getPotentielLabel, formatNumber } from '@/lib/calculations';
import type { StatsParType } from '@/lib/types';

export default async function CommunePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const commune = await prisma.communeStats.findUnique({
    where: { codeIns: code },
  });

  if (!commune) {
    notFound();
  }

  const pctPassoires = commune.pctLabelF + commune.pctLabelG;
  const potentiel = getPotentielLabel(pctPassoires);
  const renovationsPotentielles = Math.round((commune.totalCertificats * pctPassoires) / 100);

  let statsParType: StatsParType[] = [];
  if (commune.statsParType) {
    try {
      statsParType = JSON.parse(commune.statsParType);
    } catch (e) {
      console.error('Error parsing statsParType:', e);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm">
          <Link href="/" className="text-primary hover:underline">
            Accueil
          </Link>
          <span className="mx-2 text-slate-400">&gt;</span>
          <span className="text-slate-600">{commune.province}</span>
          <span className="mx-2 text-slate-400">&gt;</span>
          <span className="text-slate-900 font-medium">{commune.nom}</span>
        </nav>

        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 mb-8">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{commune.nom}</h1>
              <p className="text-lg text-slate-600">{commune.province}</p>
            </div>
            <PotentielBadge label={potentiel.label} color={potentiel.color} />
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <div className="flex items-center space-x-3 mb-2">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-sm font-medium text-slate-600">Total certificats</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">{formatNumber(commune.totalCertificats)}</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <div className="flex items-center space-x-3 mb-2">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <h3 className="text-sm font-medium text-slate-600">Passoires F+G</h3>
            </div>
            <p className="text-3xl font-bold text-red-600">{pctPassoires.toFixed(1)}%</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <div className="flex items-center space-x-3 mb-2">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <h3 className="text-sm font-medium text-slate-600">E_spec moyen</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {formatNumber(commune.eSpecMoyen, 0)}
              <span className="text-lg text-slate-500 ml-1">kWh/m²</span>
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <div className="flex items-center space-x-3 mb-2">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <h3 className="text-sm font-medium text-slate-600">Rénovations potentielles</h3>
            </div>
            <p className="text-3xl font-bold text-green-600">{formatNumber(renovationsPotentielles)}</p>
          </div>
        </div>

        {/* Chart */}
        <div className="mb-8">
          <StatsChart data={commune} />
        </div>

        {/* Stats par type */}
        {statsParType.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Statistiques par type de logement
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Type de logement</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Certificats</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">% F+G</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">E_spec moyen</th>
                  </tr>
                </thead>
                <tbody>
                  {statsParType.map((stat, idx) => (
                    <tr key={idx} className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-900">{stat.type}</td>
                      <td className="text-right py-3 px-4 text-slate-900">{formatNumber(stat.count)}</td>
                      <td className="text-right py-3 px-4 text-slate-900">{stat.pctFG.toFixed(1)}%</td>
                      <td className="text-right py-3 px-4 text-slate-900">{formatNumber(stat.eSpecMoyen, 0)} kWh</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Opportunité */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Opportunité de marché</h3>
          <p className="text-slate-700">
            Cette commune présente un potentiel <strong>{potentiel.label.toLowerCase()}</strong> avec{' '}
            <strong>{formatNumber(renovationsPotentielles)}</strong> logements potentiellement éligibles
            à une rénovation énergétique.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-4">
          <ExportButton communeCodes={[code]} />
          <Link
            href="/"
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Retour à la liste
          </Link>
        </div>
      </div>
    </div>
  );
}
