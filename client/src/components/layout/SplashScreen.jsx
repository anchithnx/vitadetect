import React from 'react';
import { motion } from 'framer-motion';
import Logo from '../ui/Logo.jsx';

// Shown for a brief moment when the app first opens, before the main UI
// mounts. Gives the (soon to be transparent-background) logo a dedicated,
// full-screen moment instead of only appearing small in the navbar.
export default function SplashScreen() {
  return (
    <motion.div
      key="splash"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-5 bg-surface dark:bg-surface-dark"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative"
      >
        <span className="absolute inset-0 -m-3 rounded-2xl border border-primary-200/70 dark:border-primary-500/20 animate-pulseRing" />
        <Logo size={72} iconSize={34} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="font-display text-lg font-semibold text-slate-900 dark:text-white"
      >
        <span className="text-primary">Vita</span><span className="text-secondary">Detect</span>
      </motion.div>

      <div className="h-1 w-40 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%]"
          animate={{ backgroundPosition: ['0% 0%', '100% 0%'] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    </motion.div>
  );
}
