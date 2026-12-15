import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Download, Trash2, Search } from 'lucide-react';
import predictionService from '../services/predictionService.js';
import { formatDate, severityStyles } from '../utils/format.js';
import { useToast } from '../hooks/useToast.jsx';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const { showToast } = useToast();

  useEffect(() => {
    predictionService.getHistory().then((h) => { setHistory(h); setLoading(false); });
  }, []);

  const handleDelete = async (id) => {
    await predictionService.deleteReport(id);
    setHistory((h) => h.filter((r) => r.id !== id));
    showToast('Report deleted.', 'success');
  };

  const filtered = history.filter((r) => r.prediction.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="section py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="eyebrow">Report history</span>
          <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">All scans</h1>
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search predictions…"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-cardDark py-2 pl-9 pr-4 text-sm focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 text-xs font-mono uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Prediction</th>
                <th className="px-6 py-3">Confidence</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading && (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-400">Loading…</td></tr>
              )}
              {!loading && filtered.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-400">No matching reports.</td></tr>
              )}
              {filtered.map((r) => {
                const sv = severityStyles(r.severity);
                return (
                  <tr key={r.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                    <td className="px-6 py-4 font-mono text-xs text-slate-500">{formatDate(r.date)}</td>
                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-100">{r.prediction}</td>
                    <td className="px-6 py-4 font-mono text-slate-500">{r.confidence}%</td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-mono font-semibold ${sv.bg} ${sv.text}`}>{r.status}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <Link to={`/result/${r.id}`} className="rounded-lg p-2 text-slate-400 hover:text-primary" aria-label="View"><Eye size={16} /></Link>
                        <button className="rounded-lg p-2 text-slate-400 hover:text-primary" onClick={() => showToast('Downloading PDF…', 'info')} aria-label="Download"><Download size={16} /></button>
                        <button className="rounded-lg p-2 text-slate-400 hover:text-danger" onClick={() => handleDelete(r.id)} aria-label="Delete"><Trash2 size={16} /></button>
                      </div>
                    </td>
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
