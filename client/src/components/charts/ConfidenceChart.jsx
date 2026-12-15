import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const CLASS_COLORS = {
  'Normal': '#10B981',
  'Vitamin A deficiency': '#F59E0B',
  'Vitamin B-12 deficiency': '#2563EB',
  'Vitamin C deficiency': '#EC4899',
  'Vitamin D deficiency': '#8B5CF6',
};

const DEFAULT_COLORS = ['#2563EB', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6', '#64748B'];

export default function ConfidenceChart({ data }) {
  // Normalize incoming data format: can be array [{name, value}] or object breakdown {"Class": prob}
  let chartData = [];

  if (Array.isArray(data)) {
    chartData = data;
  } else if (data && typeof data === 'object') {
    chartData = Object.entries(data).map(([key, val]) => {
      // If val is float between 0 and 1, convert to percentage integer/decimal
      const pct = typeof val === 'number' && val <= 1.0 ? Math.round(val * 100) : val;
      return { name: key, value: pct };
    });
  }

  if (!chartData || chartData.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-slate-400">
        No breakdown data available
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            strokeWidth={0}
          >
            {chartData.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={CLASS_COLORS[entry.name] || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [`${value}%`, name]}
            contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 12 }}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
