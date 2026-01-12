'use client';

import { COLOR_SCALE } from '@/lib/odwb/types';

interface LegendPanelProps {
  colorMetric: 'score' | 'pct_fg';
  onMetricChange: (metric: 'score' | 'pct_fg') => void;
}

export function LegendPanel({ colorMetric, onMetricChange }: LegendPanelProps) {
  const legendTitle =
    colorMetric === 'score' ? 'Score opportunité' : '% Labels F+G';

  return (
    <div className="absolute bottom-8 right-4 bg-white rounded-lg shadow-lg p-4 z-20">
      <h4 className="font-semibold text-gray-800 mb-2 text-sm">Légende</h4>

      {/* Sélecteur de métrique */}
      <div className="mb-3">
        <select
          value={colorMetric}
          onChange={(e) => onMetricChange(e.target.value as 'score' | 'pct_fg')}
          className="w-full text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="score">Score opportunité</option>
          <option value="pct_fg">% Labels F+G</option>
        </select>
      </div>

      {/* Échelle de couleurs */}
      <div className="space-y-1">
        {COLOR_SCALE.slice()
          .reverse()
          .map((item, index) => {
            const nextItem = COLOR_SCALE.slice().reverse()[index + 1];
            const label = nextItem
              ? `${item.threshold}-${nextItem.threshold}%`
              : `>${item.threshold}%`;

            return (
              <div key={item.threshold} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-gray-600">{label}</span>
              </div>
            );
          })}
      </div>

      {/* Indicateur de légende */}
      <div className="mt-3 pt-3 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">{legendTitle}</p>
      </div>
    </div>
  );
}
