import React from 'react';
import { motion } from 'framer-motion';

// Signature visual for the brand: a face silhouette inside a scan frame,
// with an animated sweep line and floating data readouts, echoing a
// clinical imaging / diagnostic HUD rather than a generic gradient blob.
export default function ScanIllustration({ className = '' }) {
  return (
    <div className={`relative aspect-square w-full max-w-md mx-auto ${className}`}>
      {/* pulse rings */}
      <span className="absolute inset-0 m-auto h-56 w-56 rounded-full border border-primary-300/60 animate-pulseRing" />
      <span className="absolute inset-0 m-auto h-56 w-56 rounded-full border border-primary-300/60 animate-pulseRing [animation-delay:1s]" />

      <div className="absolute inset-6 rounded-[2rem] border border-primary-100 dark:border-primary-500/20 bg-white/70 dark:bg-surface-cardDark/60 backdrop-blur-sm shadow-softLg overflow-hidden">
        {/* corner brackets */}
        {['top-3 left-3 border-t-2 border-l-2', 'top-3 right-3 border-t-2 border-r-2', 'bottom-3 left-3 border-b-2 border-l-2', 'bottom-3 right-3 border-b-2 border-r-2'].map((pos) => (
          <span key={pos} className={`absolute h-5 w-5 border-primary-400 ${pos}`} />
        ))}

        {/* face silhouette */}
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full p-10 text-primary-200 dark:text-primary-500/30">
          <path
            fill="currentColor"
            d="M100 20c-33 0-55 25-55 58 0 20 8 34 14 44-3 6-10 12-18 15 12 10 27 12 34 11 6 12 16 22 25 22s19-10 25-22c7 1 22-1 34-11-8-3-15-9-18-15 6-10 14-24 14-44 0-33-22-58-55-58Z"
          />
        </svg>

        {/* scan line */}
        <motion.div
          className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-secondary/30 to-transparent"
          animate={{ y: ['-20%', '120%'] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(transparent_95%,rgba(37,99,235,0.08)_95%)] bg-[length:100%_10px]" />

        {/* floating readouts */}
        <FloatingTag className="top-6 left-4" label="B12" value="94%" tone="primary" delay={0} />
        <FloatingTag className="bottom-10 right-4" label="Iron" value="55%" tone="secondary" delay={0.4} />
        <FloatingTag className="top-1/2 right-2" label="Vit D" value="40%" tone="accent" delay={0.8} />
      </div>
    </div>
  );
}

function FloatingTag({ className, label, value, tone, delay }) {
  const tones = {
    primary: 'border-primary-200 text-primary-700 bg-primary-50/90 dark:bg-primary-500/15 dark:text-primary-300',
    secondary: 'border-secondary-200 text-secondary-700 bg-secondary-50/90 dark:bg-secondary-500/15 dark:text-secondary-300',
    accent: 'border-accent-200 text-accent-600 bg-accent-50/90 dark:bg-accent-500/15 dark:text-accent-300',
  };
  return (
    <motion.div
      className={`absolute ${className} rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium shadow-soft ${tones[tone]}`}
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {label} <span className="opacity-70">{value}</span>
    </motion.div>
  );
}
