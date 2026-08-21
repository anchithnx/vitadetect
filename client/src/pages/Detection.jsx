import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScanSearch, Sun, AlignCenter, ShieldCheck } from 'lucide-react';
import UploadCard from '../components/detection/UploadCard.jsx';
import SymptomForm, { DEFAULT_SYMPTOMS, computeBmi } from '../components/detection/SymptomForm.jsx';
import ScanningOverlay from '../components/detection/ScanningOverlay.jsx';
import predictionService from '../services/predictionService.js';
import { useToast } from '../hooks/useToast.jsx';

const STAGE_COUNT = 6;

export default function Detection() {
  const [files, setFiles] = useState([]);
  const [symptomData, setSymptomData] = useState(DEFAULT_SYMPTOMS);
  const [analyzing, setAnalyzing] = useState(false);
  const [stage, setStage] = useState('');
  const [stageIndex, setStageIndex] = useState(0);
  const navigate = useNavigate();
  const { showToast } = useToast();

  // First file preview URL for the scanning overlay
  const previewUrl = files[0] ? URL.createObjectURL(files[0]) : null;

  const handleAnalyze = async () => {
    if (files.length === 0) {
      showToast('Please upload at least one image first.', 'error');
      return;
    }
    setAnalyzing(true);
    setStageIndex(0);
    try {
      // Compute BMI from weight & height; inject hidden defaults the backend model expects
      const bmi = computeBmi(symptomData.weight_kg, symptomData.height_cm) ?? 22.5;
      const payload = {
        ...symptomData,
        bmi,
        income_level: 'Middle',
        latitude_region: 'Mid',
      };
      const result = await predictionService.analyze(files, payload, (s) => {
        setStage(s);
        setStageIndex((i) => Math.min(i + 1, STAGE_COUNT));
      });
      showToast('Report generated successfully.', 'success');
      navigate(`/result/${result.id}`, { state: { report: result } });
    } catch (err) {
      showToast(err.message || 'Analysis failed. Please try again.', 'error');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="section py-14">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow font-medium tracking-wide text-primary">Detection</span>
        <h1 className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white">
          Nutritional Deficiency AI Scan
        </h1>
        <p className="mt-3 text-slate-500 dark:text-slate-400">
          Upload up to 4 photos of different visible areas and fill out the symptom questionnaire
          for fused multi-modal AI prediction.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-2xl">
        {!analyzing ? (
          <>
            <UploadCard files={files} onFilesChange={setFiles} />
            <SymptomForm values={symptomData} onChange={setSymptomData} />
          </>
        ) : (
          <ScanningOverlay
            previewUrl={previewUrl}
            stage={stage}
            progress={Math.round((stageIndex / STAGE_COUNT) * 100)}
          />
        )}

        {!analyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <button
              className="btn-primary !px-8 !py-3.5 text-base font-semibold shadow-lg shadow-primary-500/20"
              disabled={files.length === 0}
              onClick={handleAnalyze}
            >
              <ScanSearch size={20} /> Run AI Analysis
            </button>
          </motion.div>
        )}

        {!analyzing && (
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Tip icon={Sun} text="Use natural, even lighting — avoid harsh shadows." />
            <Tip icon={AlignCenter} text="Center and align the area you want scanned." />
            <Tip icon={ShieldCheck} text="Your images and symptoms are analyzed privately." />
          </div>
        )}
      </div>
    </div>
  );
}

function Tip({ icon: Icon, text }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 dark:border-slate-800 p-4">
      <Icon size={18} className="mt-0.5 shrink-0 text-primary" />
      <p className="text-sm text-slate-500 dark:text-slate-400">{text}</p>
    </div>
  );
}
