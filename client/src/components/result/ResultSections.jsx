import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity, Sparkles, AlertCircle, Apple, HeartPulse, Pill, ShieldAlert,
  Droplets, Bandage, ScanEye, Hand, Frown, Wind,
} from 'lucide-react';
import Badge from '../ui/Badge.jsx';
import { severityStyles } from '../../utils/format.js';

const SYMPTOM_ICONS = {
  Fatigue: Wind,
  'Pale Skin': Droplets,
  'Mouth Ulcers': Frown,
  Weakness: HeartPulse,
  'Hair Loss': Sparkles,
  'Dry Skin': Bandage,
  'Blurred Vision': ScanEye,
  'Numb Hands': Hand,
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.05 } }),
};

export function PredictionCard({ report }) {
  const sv = severityStyles(report.severity);
  return (
    <div className="card relative overflow-hidden p-8">
      <div className={`absolute inset-x-0 top-0 h-1 ${sv.dot}`} />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge tone="primary">AI Prediction</Badge>
          <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            {report.prediction}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Scanned region: {report.scannedRegion || 'Uploaded image'}
          </p>
        </div>
        <div className="flex gap-3">
          <Metric label="Confidence" value={`${report.confidence}%`} icon={Activity} />
          <Metric label="Severity" value={report.severity} icon={AlertCircle} tone={sv} />
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, icon: Icon, tone }) {
  return (
    <div className={`rounded-xl border px-4 py-3 text-center ${tone ? `${tone.bg} ${tone.border}` : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40'}`}>
      <Icon size={16} className={`mx-auto ${tone ? tone.text : 'text-primary'}`} />
      <div className={`mt-1 font-display text-lg font-bold ${tone ? tone.text : 'text-slate-900 dark:text-white'}`}>{value}</div>
      <div className="text-[11px] font-mono uppercase tracking-wide text-slate-400">{label}</div>
    </div>
  );
}

export function SectionCard({ title, icon: Icon, children, id }) {
  return (
    <section id={id} className="card p-6 sm:p-8">
      <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
        <Icon size={20} className="text-primary" /> {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function SymptomsGrid({ symptoms }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {symptoms.map((s, i) => {
        const Icon = (typeof s === 'string' && SYMPTOM_ICONS[s]) ? SYMPTOM_ICONS[s] : Activity;
        const text = typeof s === 'string' ? s : (s.name || JSON.stringify(s));
        return (
          <motion.div
            key={typeof s === 'string' ? s : i}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex items-start gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 p-4"
          >
            <Icon size={18} className="mt-0.5 shrink-0 text-danger" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{text}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

export function CausesList({ causes }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {causes.map((c) => (
        <li key={c} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{c}</span>
        </li>
      ))}
    </ul>
  );
}

export function FoodGrid({ foods }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {foods.map((f, i) => {
        let name = f;
        let grams = '';
        if (typeof f === 'object' && f !== null) {
          name = f.name || '';
          grams = f.grams || '';
        } else if (typeof f === 'string') {
          if (f.includes(' — ')) {
            const parts = f.split(' — ');
            name = parts[0];
            grams = parts.slice(1).join(' — ');
          } else {
            name = f;
          }
        }
        return (
          <div key={i} className="flex items-start gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/30 p-4 hover:border-secondary-200 hover:shadow-soft transition-all">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary-50 dark:bg-secondary-500/10 text-secondary">
              <Apple size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{name}</div>
              {grams && <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{grams}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function LifestyleList({ items }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item} className="flex items-start gap-3 rounded-xl bg-primary-50/60 dark:bg-primary-500/5 px-4 py-3 text-sm text-slate-700 dark:text-slate-200">
          <HeartPulse size={16} className="shrink-0 mt-0.5 text-primary" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

export function SupplementsCard({ supplements }) {
  const items = Array.isArray(supplements) ? supplements : (supplements ? [supplements] : []);
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 rounded-xl border border-accent-100 bg-accent-50 dark:bg-accent-500/10 dark:border-accent-500/20 p-4 text-sm text-accent-700 dark:text-accent-300">
        <ShieldAlert size={18} className="mt-0.5 shrink-0" />
        <span>Consult a healthcare professional before taking any supplements.</span>
      </div>
      <div className="grid gap-3">
        {items.map((s, i) => {
          if (typeof s === 'string') {
            return (
              <div key={i} className="flex items-start gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/30 p-4">
                <Pill size={18} className="shrink-0 mt-0.5 text-primary" />
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{s}</p>
              </div>
            );
          }
          return (
            <div key={s.name || i} className="flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-800 p-4">
              <Pill size={18} className="text-primary" />
              <div>
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{s.name}</div>
                {s.dose && <div className="font-mono text-xs text-slate-400">{s.dose}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Disclaimer() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-danger-100 bg-danger-50 dark:bg-danger-500/10 dark:border-danger-500/20 p-5 text-sm text-danger-700 dark:text-danger-300">
      <ShieldAlert size={20} className="mt-0.5 shrink-0" />
      <p>
        This application is intended for <strong>educational purposes only</strong>. It is NOT a replacement
        for professional medical diagnosis. Please consult a qualified healthcare provider before making
        any medical decisions.
      </p>
    </div>
  );
}
