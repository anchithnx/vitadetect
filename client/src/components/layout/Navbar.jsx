import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X, ShieldCheck, LogIn, UserPlus, LogOut, ChevronDown } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme.jsx';
import { useAuth } from '../../hooks/useAuth.jsx';
import Logo from '../ui/Logo.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/detect', label: 'Detect' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/history', label: 'History' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100/80 dark:border-slate-800/60 bg-surface/80 dark:bg-surface-dark/80 backdrop-blur-lg">
      <nav className="section flex h-16 items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 dark:text-white"
        >
          <Logo size={36} iconSize={20} />
          <span className="text-primary">Vita</span><span className="text-secondary">Detect</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary bg-primary-50 dark:bg-primary-500/10'
                    : 'text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-primary-50/60 dark:hover:bg-primary-500/10'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
            className="rounded-lg p-2.5 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => navigate('/detect')}
            className="hidden md:inline-flex btn-secondary !px-4 !py-2 text-sm"
          >
            Upload Image
          </button>

          {isAuthenticated ? (
            <div className="relative hidden md:block">
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 rounded-lg py-1.5 pl-1.5 pr-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-100 text-primary-700 dark:bg-primary-500/20 dark:text-primary-300 text-xs font-semibold">
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </span>
                {user?.name?.split(' ')[0]}
                <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute right-0 mt-2 w-44 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-surface-cardDark shadow-softLg overflow-hidden"
                  >
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <LogOut size={15} /> Log out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="hidden items-center gap-1 md:flex">
              <button onClick={() => navigate('/login')} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary">
                Log In
              </button>
              <button onClick={() => navigate('/signup')} className="btn-primary !px-4 !py-2 text-sm">
                <UserPlus size={16} /> Sign Up
              </button>
            </div>
          )}

          <button
            aria-label="Open menu"
            className="rounded-lg p-2.5 text-slate-600 dark:text-slate-300 md:hidden"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-100 dark:border-slate-800 md:hidden"
          >
            <div className="section flex flex-col gap-1 py-3">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium ${
                      isActive ? 'text-primary bg-primary-50 dark:bg-primary-500/10' : 'text-slate-600 dark:text-slate-300'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink to="/admin" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-slate-500">
                <ShieldCheck size={16} /> Admin Panel
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
