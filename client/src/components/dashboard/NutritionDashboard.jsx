import React from 'react';
import ProgressBar from '../ui/ProgressBar.jsx';

const NUTRIENTS = [
  { key: 'water', label: 'Daily Water', color: '#2563EB' },
  { key: 'protein', label: 'Protein', color: '#10B981' },
  { key: 'iron', label: 'Iron', color: '#EF4444' },
  { key: 'vitaminD', label: 'Vitamin D', color: '#F59E0B' },
  { key: 'vitaminB12', label: 'Vitamin B12', color: '#2563EB' },
  { key: 'vitaminC', label: 'Vitamin C', color: '#10B981' },
  { key: 'fiber', label: 'Fiber', color: '#F59E0B' },
  { key: 'calcium', label: 'Calcium', color: '#64748B' },
];

export default function NutritionDashboard({ data }) {
  return (
    <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {NUTRIENTS.map((n) => (
        <ProgressBar key={n.key} label={n.label} value={data?.[n.key] ?? 0} color={n.color} />
      ))}
    </div>
  );
}
