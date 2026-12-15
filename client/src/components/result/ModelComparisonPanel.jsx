import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Activity, Layers, ChevronDown, ChevronUp, CheckCircle2, AlertTriangle } from 'lucide-react';

const CLASS_COLORS = {
  'Normal':                  { bar: 'bg-emerald-500',  text: 'text-emerald-600 dark:text-emerald-400',  badge: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30' },
  'Vitamin A deficiency':    { bar: 'bg-amber-500',    text: 'text-amber-600 dark:text-amber-400',      badge: 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30' },
  'Vitamin B-12 deficiency': { bar: 'bg-blue-500',     text: 'text-blue-600 dark:text-blue-400',        badge: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/30' },
  'Vitamin C deficiency':    { bar: 'bg-pink-500',     text: 'text-pink-600 dark:text-pink-400',        badge: 'bg-pink-50 dark:bg-pink-500/10 border-pink-200 dark:border-pink-500/30' },
  'Vitamin D deficiency':    { bar: 'bg-violet-500',   text: 'text-violet-600 dark:text-violet-400',    badge: 'bg-violet-50 dark:bg-violet-500/10 border-violet-200 dark:border-violet-500/30' },
};

const DEFAULT_COLOR = { bar: 'bg-slate-400', text: 'text-slate-600 dark:text-slate-400', badge: 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700' };

function getColor(cls) {
  return CLASS_COLORS[cls] || DEFAULT_COLOR;
}

/* ── Single model column ─────────────────────────────────────────── */
function ModelColumn({ icon: Icon, label, sublabel, prediction, confidence, breakdown, accentClass, delay = 0 }) {
  const [expanded, setExpanded] = useState(false);

  const sorted = breakdown
    ? Object.entries(breakdown)
        .map(([name, val]) => ({ name, pct: typeof val === 'number' && val <= 1 ? Math.round(val * 100) : val }))
        .sort((a, b) => b.pct - a.pct)
    : [];

  const shown = expanded ? sorted : sorted.slice(0, 3);
  const clr = getColor(prediction);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft overflow-hidden"
    >
      {/* Header */}
      <div className={`flex items-center gap-3 px-5 py-4 ${accentClass}`}>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
          <Icon size={18} className="text-white" />
        </div>
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-white/70">{sublabel}</div>
          <div className="text-sm font-semibold text-white">{label}</div>
        </div>
      </div>

      {/* Prediction badge */}
      <div className="px-5 pt-5 pb-3">
        <div className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 ${clr.badge}`}>
          <CheckCircle2 size={14} className={clr.text} />
          <span className={`text-xs font-semibold ${clr.text}`}>{prediction || '—'}</span>
        </div>
        <div className="mt-3 flex items-end gap-1">
          <span className="font-display text-3xl font-bold text-slate-900 dark:text-white">{confidence ?? '—'}</span>
          <span className="mb-1 text-sm text-slate-400">%</span>
          <span className="mb-1 ml-1 text-xs text-slate-400">confidence</span>
        </div>

        {/* Confidence bar */}
        <div className="mt-3 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${confidence ?? 0}%` }}
            transition={{ duration: 0.8, delay: delay + 0.3, ease: 'easeOut' }}
            className={`h-full rounded-full ${clr.bar}`}
          />
        </div>
      </div>

      {/* Per-class breakdown */}
      {sorted.length > 0 && (
        <div className="px-5 pb-5 mt-1 flex-1">
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-3">Class probabilities</div>
          <div className="space-y-2.5">
            {shown.map(({ name, pct }, i) => {
              const c = getColor(name);
              const isTop = name === prediction;
              return (
                <div key={name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className={`font-medium flex items-center gap-1.5 ${isTop ? c.text : 'text-slate-500 dark:text-slate-400'}`}>
                      {isTop && <span className={`h-1.5 w-1.5 rounded-full ${c.bar} inline-block flex-shrink-0`} />}
                      <span className="truncate max-w-[130px]">{name}</span>
                    </span>
                    <span className={`font-mono flex-shrink-0 ml-1 ${isTop ? c.text : 'text-slate-400'}`}>{pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, delay: delay + 0.2 + i * 0.06, ease: 'easeOut' }}
                      className={`h-full rounded-full ${c.bar} ${isTop ? 'opacity-100' : 'opacity-35'}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          {sorted.length > 3 && (
            <button
              onClick={() => setExpanded(v => !v)}
              className="mt-3 flex items-center gap-1 text-xs text-slate-400 hover:text-primary transition-colors"
            >
              {expanded
                ? <><ChevronUp size={12} /> Show less</>
                : <><ChevronDown size={12} /> Show {sorted.length - 3} more</>}
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
}

/* ── Agreement indicator ─────────────────────────────────────────── */
function AgreementBanner({ imagePred, symptomPred, fusedPred, winningModel, imageConf, symptomConf, flagUncertain }) {
  const isDisagreement = flagUncertain !== undefined ? flagUncertain : (imagePred !== symptomPred && imagePred !== fusedPred && symptomPred !== fusedPred);

  if (!isDisagreement && (flagUncertain === false || (imagePred === symptomPred && symptomPred === fusedPred))) {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-5 py-4 text-sm text-emerald-700 dark:text-emerald-300">
        <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
        <span><strong>All models agree</strong> — both image analysis and symptom analysis point to the same condition, giving high diagnostic confidence.</span>
      </div>
    );
  }

  if (isDisagreement && winningModel) {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 px-5 py-4 text-sm text-rose-700 dark:text-rose-300">
        <AlertTriangle size={16} className="shrink-0 mt-0.5" />
        <span><strong>Models disagree</strong> — Image analysis strongly suggests {imagePred} ({imageConf}%); symptom analysis suggests {symptomPred} ({symptomConf}%). Showing the {winningModel} analysis's result — please consult a healthcare professional given the conflicting signals.</span>
      </div>
    );
  }

  const twoAgree = imagePred === symptomPred || imagePred === fusedPred || symptomPred === fusedPred;

  if (twoAgree) {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 px-5 py-4 text-sm text-amber-700 dark:text-amber-300">
        <AlertTriangle size={16} className="shrink-0 mt-0.5" />
        <span><strong>Partial agreement</strong> — two out of three signals align. The combined result reflects a weighted fusion of both models.</span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 rounded-2xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 px-5 py-4 text-sm text-rose-700 dark:text-rose-300">
      <AlertTriangle size={16} className="shrink-0 mt-0.5" />
      <span><strong>Models disagree</strong> — image and symptom analysis suggest different conditions. Please consult a healthcare professional for a confident assessment.</span>
    </div>
  );
}

/* ── Main export ─────────────────────────────────────────────────── */
export default function ModelComparisonPanel({ report }) {
  if (!report) return null;

  const hasPerModel = report.image_breakdown && report.symptom_breakdown;

  return (
    <section className="card p-6 sm:p-8 space-y-6">
      {/* Title */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Layers size={20} className="text-primary" />
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Model Analysis Breakdown
          </h2>
        </div>
        <p className="text-sm text-slate-400">
          Individual predictions from each AI model vs. their weighted combined result.
        </p>
      </div>

      {/* Agreement banner — only when we have real per-model data */}
      {hasPerModel && (
        <AgreementBanner
          imagePred={report.image_prediction}
          symptomPred={report.symptom_prediction}
          fusedPred={report.prediction}
          winningModel={report.winning_model}
          imageConf={report.image_confidence}
          symptomConf={report.symptom_confidence}
          flagUncertain={report.flag_uncertain}
        />
      )}

      {/* Three columns */}
      <div className="grid gap-4 sm:grid-cols-3">
        <ModelColumn
          icon={Camera}
          label="Image Model"
          sublabel="Visual · CNN"
          prediction={report.image_prediction ?? report.prediction}
          confidence={report.image_confidence ?? report.confidence}
          breakdown={report.image_breakdown ?? report.breakdown}
          accentClass="bg-gradient-to-br from-blue-600 to-cyan-500"
          delay={0}
        />
        <ModelColumn
          icon={Activity}
          label="Symptom Model"
          sublabel="Clinical · MLP"
          prediction={report.symptom_prediction ?? report.prediction}
          confidence={report.symptom_confidence ?? report.confidence}
          breakdown={report.symptom_breakdown ?? report.breakdown}
          accentClass="bg-gradient-to-br from-violet-600 to-purple-500"
          delay={0.12}
        />
        <ModelColumn
          icon={Layers}
          label="Combined Result"
          sublabel="Weighted Fusion"
          prediction={report.prediction}
          confidence={report.confidence}
          breakdown={report.breakdown}
          accentClass="bg-gradient-to-br from-primary to-accent"
          delay={0.24}
        />
      </div>

      {/* Footer note */}
      <p className="text-[11px] text-slate-400 text-center">
        Fusion uses class-specific weights — Image model: 45–60% · Symptom model: 40–55% — calibrated on held-out validation data.
      </p>
    </section>
  );
}
