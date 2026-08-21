import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock } from 'lucide-react';

export default function RecoveryTimeline({ timeline }) {
  if (!timeline) return null;

  if (typeof timeline === 'string') {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 p-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary-50 dark:bg-secondary-500/10 text-secondary">
          <Clock size={18} />
        </div>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {timeline}
        </p>
      </div>
    );
  }

  if (Array.isArray(timeline)) {
    if (timeline.length === 1 && typeof timeline[0] === 'string') {
      return (
        <div className="flex items-start gap-3 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 p-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary-50 dark:bg-secondary-500/10 text-secondary">
            <Clock size={18} />
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {timeline[0]}
          </p>
        </div>
      );
    }

    return (
      <div className="relative">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-700 sm:left-1/2" />
        <div className="space-y-6">
          {timeline.map((t, i) => {
            const week = typeof t === 'string' ? `Phase ${i + 1}` : t.week;
            const milestone = typeof t === 'string' ? t : t.milestone;
            return (
              <motion.div
                key={week || i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative flex items-start gap-4 sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-8' : 'sm:ml-auto sm:pl-8 sm:flex-row-reverse sm:text-right'}`}
              >
                <span className="z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-white shadow-soft">
                  <CheckCircle2 size={16} />
                </span>
                <div>
                  <div className="font-mono text-xs font-semibold uppercase tracking-wide text-secondary">{week}</div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{milestone}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}
