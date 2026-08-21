import React from 'react';

export default function Badge({ children, tone = 'primary', className = '' }) {
  const tones = {
    primary: 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300',
    secondary: 'bg-secondary-50 text-secondary-700 dark:bg-secondary-500/10 dark:text-secondary-300',
    accent: 'bg-accent-50 text-accent-600 dark:bg-accent-500/10 dark:text-accent-300',
    danger: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10 dark:text-danger-300',
    neutral: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold font-mono uppercase tracking-wide ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
