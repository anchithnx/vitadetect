import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';

export default function ScanningOverlay({ previewUrl, stage, progress }) {
  return (
    <div className="card overflow-hidden p-8">
      <div className="mx-auto max-w-sm">
        <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl border border-primary-100 dark:border-primary-500/20">
          {previewUrl && (
            <img src={previewUrl} alt="Analyzing" className="h-full w-full object-cover opacity-80" />
          )}
          <motion.div
            className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-primary/40 to-transparent"
            animate={{ y: ['-10%', '110%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(transparent_92%,rgba(37,99,235,0.15)_92%)] bg-[length:100%_8px]" />
          {['top-2 left-2 border-t-2 border-l-2', 'top-2 right-2 border-t-2 border-r-2', 'bottom-2 left-2 border-b-2 border-l-2', 'bottom-2 right-2 border-b-2 border-r-2'].map((pos) => (
            <span key={pos} className={`absolute h-6 w-6 border-secondary ${pos}`} />
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-primary">
          <motion.span animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
            <BrainCircuit size={20} />
          </motion.span>
          <span className="font-display text-sm font-semibold">{stage}</span>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%]"
            animate={{ width: `${progress}%`, backgroundPosition: ['0% 0%', '100% 0%'] }}
            transition={{ width: { duration: 0.4 }, backgroundPosition: { duration: 2, repeat: Infinity } }}
          />
        </div>
        <p className="mt-2 text-center font-mono text-xs text-slate-400">{progress}% complete</p>
      </div>
    </div>
  );
}
