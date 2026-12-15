import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, UserPlus } from 'lucide-react';
import FormField from '../components/ui/FormField.jsx';
import Logo from '../components/ui/Logo.jsx';
import { useAuth } from '../hooks/useAuth.jsx';
import { useToast } from '../hooks/useToast.jsx';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.name) e.name = 'Name is required.';
    if (!form.email) e.email = 'Email is required.';
    if (!form.password) e.password = 'Password is required.';
    else if (form.password.length < 6) e.password = 'Use at least 6 characters.';
    if (form.confirm !== form.password) e.confirm = 'Passwords do not match.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await signup(form);
      showToast('Account created — welcome to VitaDetect!', 'success');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      showToast(err.message || 'Could not create account.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section flex min-h-[calc(100vh-8rem)] items-center justify-center py-16">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card w-full max-w-md p-8">
        <div className="flex flex-col items-center text-center">
          <Logo size={48} iconSize={22} />
          <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">Create your account</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Track reports and nutrition trends over time.</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <FormField
            label="Full name"
            icon={User}
            placeholder="Jane Doe"
            value={form.name}
            error={errors.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
          <FormField
            label="Email"
            icon={Mail}
            type="email"
            placeholder="you@example.com"
            value={form.email}
            error={errors.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
          <FormField
            label="Password"
            icon={Lock}
            type="password"
            placeholder="At least 6 characters"
            value={form.password}
            error={errors.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          />
          <FormField
            label="Confirm password"
            icon={Lock}
            type="password"
            placeholder="Repeat your password"
            value={form.confirm}
            error={errors.confirm}
            onChange={(e) => setForm((f) => ({ ...f, confirm: e.target.value }))}
          />
          <button type="submit" disabled={submitting} className="btn-primary w-full">
            <UserPlus size={18} /> {submitting ? 'Creating account…' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Log in</Link>
        </p>
      </motion.div>
    </div>
  );
}
