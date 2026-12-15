import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { User, Gauge, Upload, TrendingUp, Download, Trash2, Eye } from 'lucide-react';
import predictionService from '../services/predictionService.js';
import { formatDate, severityStyles } from '../utils/format.js';
import { useToast } from '../hooks/useToast.jsx';
import Badge from '../components/ui/Badge.jsx';

const TREND_DATA = [
  { month: 'Feb', score: 58 },
  { month: 'Mar', score: 63 },
  { month: 'Apr', score: 61 },
  { month: 'May', score: 70 },
  { month: 'Jun', score: 74 },
  { month: 'Jul', score: 79 },
];

export default function Dashboard() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    predictionService.getHistory().then((h) => { setHistory(h); setLoading(false); });
  }, []);

  const handleDelete = async (id) => {
    await predictionService.deleteReport(id);
    setHistory((h) => h.filter((r) => r.id !== id));
    showToast('Report deleted.', 'success');
  };

  const healthScore = 79;

  return (
    <div className="section py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="eyebrow">Your dashboard</span>
          <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">Welcome back</h1>
        </div>
        <Link to="/detect" className="btn-primary !px-4 !py-2 text-sm">
          <Upload size={16} /> New Scan
        </Link>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Profile */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary dark:bg-primary-500/10">
              <User size={24} />
            </div>
            <div>
              <div className="font-display font-semibold text-slate-900 dark:text-white">Guest User</div>
              <div className="text-xs text-slate-400">guest@vitadetect.app</div>
            </div>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <Stat label="Total Scans" value={history.length} />
            <Stat label="Member Since" value="Jul 2026" />
          </dl>
        </motion.div>

        {/* Health score */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="card p-6">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-slate-900 dark:text-white">
              <Gauge size={18} className="text-secondary" /> Health Score
            </h3>
            <Badge tone="secondary">Improving</Badge>
          </div>
          <div className="mt-4 flex items-end gap-2">
            <span className="font-display text-4xl font-bold text-secondary">{healthScore}</span>
            <span className="mb-1 text-sm text-slate-400">/ 100</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">Based on your recent nutrition reports and dashboard trends.</p>
        </motion.div>

        {/* Trends */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6 lg:col-span-1">
          <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-slate-900 dark:text-white">
            <TrendingUp size={18} className="text-primary" /> Health Trend
          </h3>
          <div className="mt-2 h-28">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND_DATA}>
                <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Line type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Recent uploads / reports */}
      <div className="mt-10 card p-6">
        <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">Recent Reports</h3>
        <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
          {loading && <p className="py-6 text-sm text-slate-400">Loading reports…</p>}
          {!loading && history.length === 0 && <p className="py-6 text-sm text-slate-400">No reports yet. Run your first scan.</p>}
          {history.map((r) => {
            const sv = severityStyles(r.severity);
            return (
              <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <div className="font-medium text-slate-800 dark:text-slate-100">{r.prediction}</div>
                  <div className="text-xs text-slate-400 font-mono">{formatDate(r.date)}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-mono font-semibold ${sv.bg} ${sv.text}`}>{r.severity}</span>
                  <span className="text-sm font-mono text-slate-500">{r.confidence}%</span>
                  <Link to={`/result/${r.id}`} className="rounded-lg p-2 text-slate-400 hover:text-primary" aria-label="View report"><Eye size={16} /></Link>
                  <button className="rounded-lg p-2 text-slate-400 hover:text-primary" onClick={() => showToast('Downloading PDF…', 'info')} aria-label="Download"><Download size={16} /></button>
                  <button className="rounded-lg p-2 text-slate-400 hover:text-danger" onClick={() => handleDelete(r.id)} aria-label="Delete"><Trash2 size={16} /></button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="font-display text-lg font-bold text-slate-900 dark:text-white">{value}</div>
      <div className="text-xs text-slate-400">{label}</div>
    </div>
  );
}
