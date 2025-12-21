'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { LABEL_COLORS } from '@/lib/calculations';
import type { LabelPEB } from '@/lib/types';

interface StatsChartProps {
  data: {
    pctLabelA: number;
    pctLabelB: number;
    pctLabelC: number;
    pctLabelD: number;
    pctLabelE: number;
    pctLabelF: number;
    pctLabelG: number;
  };
}

export default function StatsChart({ data }: StatsChartProps) {
  const chartData = [
    { name: 'A++/A+/A', value: data.pctLabelA, fill: LABEL_COLORS['A'] },
    { name: 'B', value: data.pctLabelB, fill: LABEL_COLORS['B'] },
    { name: 'C', value: data.pctLabelC, fill: LABEL_COLORS['C'] },
    { name: 'D', value: data.pctLabelD, fill: LABEL_COLORS['D'] },
    { name: 'E', value: data.pctLabelE, fill: LABEL_COLORS['E'] },
    { name: 'F', value: data.pctLabelF, fill: LABEL_COLORS['F'] },
    { name: 'G', value: data.pctLabelG, fill: LABEL_COLORS['G'] },
  ].filter(item => item.value > 0);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">
        Distribution des labels énergétiques
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number | undefined) => value ? `${value.toFixed(1)}%` : '0%'}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
