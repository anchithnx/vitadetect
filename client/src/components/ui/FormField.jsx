import React from 'react';

export default function FormField({ label, icon: Icon, error, ...inputProps }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{label}</span>
      <div className="relative">
        {Icon && <Icon size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />}
        <input
          {...inputProps}
          className={`w-full rounded-xl border bg-white dark:bg-surface-cardDark py-2.5 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-200 dark:focus:ring-primary-500/30 transition-colors ${
            Icon ? 'pl-10 pr-4' : 'px-4'
          } ${error ? 'border-danger-300' : 'border-slate-200 dark:border-slate-700 focus:border-primary'}`}
        />
      </div>
      {error && <span className="mt-1.5 block text-xs text-danger">{error}</span>}
    </label>
  );
}
