import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ScanFace, Sparkles, Salad, UtensilsCrossed, LayoutDashboard, ShieldCheck,
  Upload, BrainCircuit, Stethoscope, FileText, ListChecks, ArrowRight,
  Microscope, Database, Percent, GraduationCap,
} from 'lucide-react';
import ScanIllustration from '../components/ui/ScanIllustration.jsx';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: 'easeOut' } }),
};

const features = [
  { icon: ScanFace, title: 'AI Image Detection', desc: 'Upload a photo of your face, tongue, nails, eyes, or skin for automated visual analysis.' },
  { icon: Sparkles, title: 'Vitamin Analysis', desc: 'A trained model estimates the most likely deficiency and how confident it is.' },
  { icon: UtensilsCrossed, title: 'Nutrition Advice', desc: 'Get plain-language guidance on causes and lifestyle changes that can help.' },
  { icon: Salad, title: 'Food Recommendations', desc: 'See specific foods to add to your diet, matched to your detected deficiency.' },
  { icon: LayoutDashboard, title: 'Health Dashboard', desc: 'Track nutrient trends and past reports in one clear, visual dashboard.' },
  { icon: ShieldCheck, title: 'Secure & Private', desc: 'Your images and reports stay tied to your account and are yours to delete anytime.' },
];

const steps = [
  { icon: Upload, title: 'Upload Image', desc: 'Provide a clear photo of your face, tongue, nails, eyes, or skin.' },
  { icon: BrainCircuit, title: 'AI Analysis', desc: 'A CNN model extracts visual features from the image.' },
  { icon: Stethoscope, title: 'Detect Deficiency', desc: 'The model compares features against known deficiency patterns.' },
  { icon: FileText, title: 'View Report', desc: 'Get a full report: symptoms, causes, foods, and confidence score.' },
  { icon: ListChecks, title: 'Follow Recommendations', desc: 'Apply the nutrition and lifestyle guidance to your routine.' },
];

const aboutPoints = [
  { icon: Microscope, title: 'CNN Image Classification', desc: 'A convolutional neural network learns visual patterns linked to specific deficiencies.' },
  { icon: BrainCircuit, title: 'Deep Learning', desc: 'Layered feature extraction picks up on subtle skin, nail, and tongue signals.' },
  { icon: Database, title: 'Medical Dataset', desc: 'Trained on a labeled dataset of reference images across deficiency types.' },
  { icon: Percent, title: 'Prediction Confidence', desc: 'Every result includes a confidence score, never a definitive diagnosis.' },
  { icon: GraduationCap, title: 'Educational Tool', desc: 'Built to inform and guide — always paired with a doctor for real decisions.' },
];

export default function Landing() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary-100/60 dark:bg-primary-500/5 blur-3xl" />
        <div className="section grid items-center gap-12 lg:grid-cols-2">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <span className="eyebrow">AI-Assisted Nutritional Screening</span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem]">
              AI Powered Vitamin <span className="text-primary">Deficiency</span> Detection
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Upload an image of your face, tongue, nails, eyes, or skin to receive an AI-based
              analysis of possible vitamin deficiencies — along with symptoms, nutritional
              guidance, and food recommendations.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/detect" className="btn-primary">
                <Upload size={18} /> Upload Image
              </Link>
              <a href="#how-it-works" className="btn-secondary">
                Learn More <ArrowRight size={16} />
              </a>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
              <Stat value="12+" label="Vitamins Tracked" />
              <Stat value="94%" label="Avg. Confidence" />
              <Stat value="8 wk" label="Typical Recovery" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
            <ScanIllustration />
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section py-20">
        <SectionHeading eyebrow="Capabilities" title="Everything you need to understand your scan" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              className="card p-6 hover:shadow-softLg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary dark:bg-primary-500/10">
                <f.icon size={22} />
              </div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section py-20">
        <SectionHeading eyebrow="Process" title="How it works" />
        <div className="relative mt-14">
          <div className="absolute left-6 top-6 hidden h-[calc(100%-3rem)] w-px bg-gradient-to-b from-primary-200 via-primary-200 to-transparent dark:from-primary-500/30 lg:block" />
          <div className="grid gap-6 lg:grid-cols-5">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={fadeUp}
                className="relative flex flex-col items-start gap-3"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shadow-glow font-mono text-sm font-semibold">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <s.icon size={20} className="text-primary" />
                <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">{s.title}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT AI */}
      <section id="about-ai" className="bg-white dark:bg-surface-cardDark/40 py-20 border-y border-slate-100 dark:border-slate-800">
        <div className="section">
          <SectionHeading eyebrow="About the model" title="Built on transparent, explainable AI" align="left" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {aboutPoints.map((p, i) => (
              <motion.div
                key={p.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={fadeUp}
                className="rounded-2xl border border-slate-100 dark:border-slate-800 p-5"
              >
                <p.icon size={20} className="text-secondary" />
                <h4 className="mt-3 font-display text-sm font-semibold text-slate-900 dark:text-white">{p.title}</h4>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section py-20 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Ready to see your report?</h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400">
            It takes less than a minute. Upload a clear photo and get an educational, AI-generated nutrition report.
          </p>
          <Link to="/detect" className="btn-primary mt-8">
            <Upload size={18} /> Start Detection
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <div className="font-display text-xl font-bold text-slate-900 dark:text-white">{value}</div>
      <div className="text-xs text-slate-400">{label}</div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, align = 'center' }) {
  return (
    <div className={align === 'center' ? 'text-center mx-auto max-w-xl' : ''}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">{title}</h2>
    </div>
  );
}
