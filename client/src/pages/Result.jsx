import React, { useEffect, useState } from 'react';
import { useLocation, useParams, useNavigate, Link } from 'react-router-dom';
import {
  Stethoscope, AlertTriangle, Salad, HeartPulse, Pill, TrendingUp,
  PieChart as PieIcon, Gauge, Download, Mail, Printer, Share2, ArrowLeft,
} from 'lucide-react';
import {
  PredictionCard, SectionCard, SymptomsGrid, CausesList, FoodGrid,
  LifestyleList, SupplementsCard, Disclaimer,
} from '../components/result/ResultSections.jsx';
import ConfidenceChart from '../components/charts/ConfidenceChart.jsx';
import RecoveryTimeline from '../components/result/RecoveryTimeline.jsx';
import NutritionDashboard from '../components/dashboard/NutritionDashboard.jsx';
import predictionService from '../services/predictionService.js';
import { useToast } from '../hooks/useToast.jsx';
import ModelComparisonPanel from '../components/result/ModelComparisonPanel.jsx';

export default function Result() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [report, setReport] = useState(location.state?.report || null);
  const [loading, setLoading] = useState(!location.state?.report);

  useEffect(() => {
    if (report) return;
    setLoading(true);
    predictionService
      .getReport(id)
      .then(setReport)
      .catch(() => showToast('Could not load this report.', 'error'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAction = (label) => showToast(`${label} — this is a placeholder in the demo build.`, 'info');

  if (loading) {
    return <div className="section py-24 text-center text-slate-400">Loading report…</div>;
  }
  if (!report) {
    return (
      <div className="section py-24 text-center">
        <p className="text-slate-500">Report not found.</p>
        <Link to="/detect" className="btn-primary mt-6 inline-flex">Run a new scan</Link>
      </div>
    );
  }

  return (
    <div className="section py-12">
      <button onClick={() => navigate('/detect')} className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary">
        <ArrowLeft size={16} /> New scan
      </button>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <PredictionCard report={report} />

          <ModelComparisonPanel report={report} />

          {report.symptoms?.length > 0 && (
            <SectionCard title="Symptoms" icon={AlertTriangle}>
              <SymptomsGrid symptoms={report.symptoms} />
            </SectionCard>
          )}

          {report.causes?.length > 0 && (
            <SectionCard title="Possible Causes" icon={Stethoscope}>
              <CausesList causes={report.causes} />
            </SectionCard>
          )}

          {report.foods?.length > 0 && (
            <SectionCard title="Food Recommendations" icon={Salad}>
              <FoodGrid foods={report.foods} />
            </SectionCard>
          )}

          {report.recommendations?.length > 0 && (
            <SectionCard title="Recommendations" icon={HeartPulse}>
              <LifestyleList items={report.recommendations} />
            </SectionCard>
          )}

          {report.lifestyle?.length > 0 && (
            <SectionCard title="Lifestyle Recommendations" icon={HeartPulse}>
              <LifestyleList items={report.lifestyle} />
            </SectionCard>
          )}

          {report.supplements?.length > 0 && (
            <SectionCard title="Supplements" icon={Pill}>
              <SupplementsCard supplements={report.supplements} />
            </SectionCard>
          )}

          {(report.recoveryTimeline || report.recovery_timeline) && (
            <SectionCard title="Recovery Timeline" icon={TrendingUp}>
              <RecoveryTimeline timeline={report.recoveryTimeline || report.recovery_timeline} />
            </SectionCard>
          )}

          <Disclaimer />
        </div>

        <div className="space-y-6">
          {report.breakdown && (
            <SectionCard title="Confidence Breakdown" icon={PieIcon}>
              <ConfidenceChart data={report.breakdown} />
            </SectionCard>
          )}

          {report.dashboard && Object.keys(report.dashboard).length > 0 && (
            <SectionCard title="Nutrition Snapshot" icon={Gauge}>
              <NutritionDashboard data={report.dashboard} />
            </SectionCard>
          )}

          <div className="card p-6">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">Report actions</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <ActionButton icon={Download} label="Download PDF" onClick={() => handleAction('Download PDF')} />
              <ActionButton icon={Mail} label="Email report" onClick={() => handleAction('Email report')} />
              <ActionButton icon={Printer} label="Print" onClick={() => handleAction('Print')} />
              <ActionButton icon={Share2} label="Share" onClick={() => handleAction('Share')} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 rounded-xl border border-slate-100 dark:border-slate-800 p-4 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-primary-200 hover:text-primary transition-colors"
    >
      <Icon size={18} />
      {label}
    </button>
  );
}
