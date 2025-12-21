import Link from 'next/link';
import PotentielBadge from './PotentielBadge';
import { formatNumber } from '@/lib/calculations';
import { getPotentielLabel } from '@/lib/calculations';
import type { CommuneStats } from '@/lib/types';

interface CommuneCardProps {
  commune: CommuneStats;
}

export default function CommuneCard({ commune }: CommuneCardProps) {
  const pctPassoires = commune.pctLabelF + commune.pctLabelG;
  const potentiel = getPotentielLabel(pctPassoires);

  return (
    <Link href={`/commune/${commune.codeIns}`}>
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex justify-between items-start mb-4">
          <PotentielBadge label={potentiel.label} color={potentiel.color} />
          <span className="text-sm text-slate-500">{commune.province}</span>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-3">
          {commune.nom}
        </h3>

        <div className="space-y-2">
          <div className="flex items-center">
            <div className="flex-1 bg-slate-100 rounded-full h-2">
              <div
                className="bg-red-500 h-2 rounded-full"
                style={{ width: `${Math.min(pctPassoires, 100)}%` }}
              />
            </div>
            <span className="ml-3 text-sm font-semibold text-slate-700">
              {pctPassoires.toFixed(1)}% passoires
            </span>
          </div>

          <div className="flex items-center justify-between text-sm text-slate-600 mt-3">
            <span>{formatNumber(commune.totalCertificats)} certificats</span>
            <span>•</span>
            <span>{formatNumber(commune.eSpecMoyen, 0)} kWh/m²</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
