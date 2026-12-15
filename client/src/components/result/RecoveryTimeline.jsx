import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function RecoveryTimeline({ timeline }) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-700 sm:left-1/2" />
      <div className="space-y-6">
        {timeline.map((t, i) => (
          <motion.div
            key={t.week}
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
              <div className="font-mono text-xs font-semibold uppercase tracking-wide text-secondary">{t.week}</div>
              <p className="text-sm text-slate-600 dark:text-slate-300">{t.milestone}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
