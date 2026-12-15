import React from 'react';
import { Link } from 'react-router-dom';
import { Github, ShieldCheck } from 'lucide-react';
import Logo from '../ui/Logo.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 dark:border-slate-800 bg-white/60 dark:bg-surface-cardDark/40 mt-24">
      <div className="section py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
            <Logo size={32} iconSize={16} />
            <span className="text-primary">Vita</span><span className="text-secondary">Detect</span>
          </div>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 max-w-xs">
            Educational AI tool that estimates possible vitamin and mineral deficiencies from a photo.
          </p>
        </div>

        <FooterCol title="Product" links={[
          { label: 'Detect Deficiency', to: '/detect' },
          { label: 'Dashboard', to: '/dashboard' },
          { label: 'History', to: '/history' },
        ]} />
        <FooterCol title="Company" links={[
          { label: 'How it works', to: '/#how-it-works' },
          { label: 'About the AI', to: '/#about-ai' },
          { label: 'Admin panel', to: '/admin' },
        ]} />
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">Disclaimer</h4>
          <p className="mt-3 flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-secondary" />
            For educational purposes only. Not a substitute for professional medical diagnosis.
          </p>
        </div>
      </div>
      <div className="border-t border-slate-100 dark:border-slate-800 py-6 text-center text-xs text-slate-400 font-mono">
        © {new Date().getFullYear()} VitaDetect — Educational demo, not a medical device.
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
