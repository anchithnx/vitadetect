import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { Database, Target, Percent, RefreshCcw, UploadCloud, Users, Activity } from 'lucide-react';
import { MOCK_HISTORY } from '../services/mockData.js';
import { formatDate, severityStyles } from '../utils/format.js';
import { useToast } from '../hooks/useToast.jsx';

const METRICS = [
  { label: 'Dataset Size', value: '18,420', icon: Database, sub: 'labeled images' },
  { label: 'Model Accuracy', value: '92.4%', icon: Target, sub: 'validation set' },
  { label: 'Precision', value: '90.1%', icon: Percent, sub: 'weighted avg' },
  { label: 'Recall', value: '89.6%', icon: Activity, sub: 'weighted avg' },
];

const CLASS_ACCURACY = [
  { name: 'B12', acc: 94 },
  { name: 'Vit D', acc: 88 },
  { name: 'Iron', acc: 91 },
  { name: 'Vit C', acc: 85 },
  { name: 'Zinc', acc: 82 },
];

export default function Admin() {
  const [retraining, setRetraining] = useState(false);
  const { showToast } = useToast();

  const handleRetrain = () => {
    setRetraining(true);
    showToast('Retraining job queued (placeholder — no real model attached yet).', 'info');
    setTimeout(() => setRetraining(false), 2200);
  };

  return (
    <div className="section py-12">
      <span className="eyebrow">Admin panel</span>
      <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">Model & dataset overview</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Placeholder metrics — connect this panel to the real training pipeline once the model is deployed.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((m) => (
          <div key={m.label} className="card p-5">
            <m.icon size={18} className="text-primary" />
            <div className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">{m.value}</div>
            <div className="text-xs text-slate-400">{m.label} · {m.sub}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">Per-class accuracy (F1)</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CLASS_ACCURACY}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Bar dataKey="acc" fill="#2563EB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6 flex flex-col justify-between">
          <div>
            <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-slate-900 dark:text-white">
              <Users size={16} className="text-secondary" /> Users
            </h3>
            <div className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white">1,204</div>
            <p className="text-xs text-slate-400">registered accounts</p>
          </div>
          <div className="mt-6 space-y-3">
            <button className="btn-secondary w-full !py-2.5 text-sm">
              <UploadCloud size={16} /> Upload Dataset
            </button>
            <button onClick={handleRetrain} disabled={retraining} className="btn-primary w-full !py-2.5 text-sm">
              <RefreshCcw size={16} className={retraining ? 'animate-spin' : ''} />
              {retraining ? 'Retraining…' : 'Retrain Model'}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 card overflow-hidden">
        <h3 className="p-6 pb-0 font-display text-sm font-semibold text-slate-900 dark:text-white">Recent predictions</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-slate-100 dark:border-slate-800 text-xs font-mono uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Prediction</th>
                <th className="px-6 py-3">Confidence</th>
                <th className="px-6 py-3">Severity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MOCK_HISTORY.map((r) => {
                const sv = severityStyles(r.severity);
                return (
                  <tr key={r.id}>
                    <td className="px-6 py-3 font-mono text-xs text-slate-500">{formatDate(r.date)}</td>
                    <td className="px-6 py-3 text-slate-700 dark:text-slate-200">{r.prediction}</td>
                    <td className="px-6 py-3 font-mono text-slate-500">{r.confidence}%</td>
                    <td className="px-6 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-mono font-semibold ${sv.bg} ${sv.text}`}>{r.severity}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
