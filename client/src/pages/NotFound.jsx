import React from 'react';
import { Link } from 'react-router-dom';
import { ScanFace } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="section flex flex-col items-center justify-center py-32 text-center">
      <ScanFace size={40} className="text-primary" />
      <h1 className="mt-4 font-display text-3xl font-bold text-slate-900 dark:text-white">Page not found</h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">The scan couldn't find what you're looking for.</p>
      <Link to="/" className="btn-primary mt-6">Back to home</Link>
    </div>
  );
}
