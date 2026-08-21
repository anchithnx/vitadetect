import React from 'react';

export const CATEGORICAL_OPTIONS = {
  gender: ['Female', 'Male'],
  smoking_status: ['Current', 'Former', 'Never'],
  alcohol_consumption: ['Heavy', 'Moderate', 'Unknown'],
  exercise_level: ['Active', 'Light', 'Moderate', 'Sedentary'],
  diet_type: ['Omnivore', 'Pescatarian', 'Vegan', 'Vegetarian'],
  sun_exposure: ['High', 'Low', 'Moderate'],
};

export const SYMPTOM_FLAGS = [
  { id: 'has_night_blindness', label: 'Night blindness' },
  { id: 'has_fatigue', label: 'Fatigue / Lethargy' },
  { id: 'has_bleeding_gums', label: 'Bleeding gums' },
  { id: 'has_bone_pain', label: 'Bone or joint pain' },
  { id: 'has_muscle_weakness', label: 'Muscle weakness' },
  { id: 'has_numbness_tingling', label: 'Numbness / Tingling in hands or feet' },
  { id: 'has_memory_problems', label: 'Memory problems / Brain fog' },
  { id: 'has_pale_skin', label: 'Pale skin' },
];

export const DEFAULT_SYMPTOMS = {
  gender: 'Female',
  smoking_status: 'Never',
  alcohol_consumption: 'Moderate',
  exercise_level: 'Moderate',
  diet_type: 'Omnivore',
  sun_exposure: 'Moderate',
  age: 30,
  weight_kg: 65,
  height_cm: 170,
  has_night_blindness: 0,
  has_fatigue: 0,
  has_bleeding_gums: 0,
  has_bone_pain: 0,
  has_muscle_weakness: 0,
  has_numbness_tingling: 0,
  has_memory_problems: 0,
  has_pale_skin: 0,
};

/** Compute BMI from weight (kg) and height (cm). Returns null if inputs are invalid. */
export function computeBmi(weight_kg, height_cm) {
  const w = parseFloat(weight_kg);
  const h = parseFloat(height_cm);
  if (!w || !h || h <= 0) return null;
  return parseFloat((w / ((h / 100) ** 2)).toFixed(1));
}

function BmiBadge({ bmi }) {
  if (bmi === null) return null;
  let label, color;
  if (bmi < 18.5) { label = 'Underweight'; color = 'text-blue-500'; }
  else if (bmi < 25) { label = 'Normal'; color = 'text-emerald-500'; }
  else if (bmi < 30) { label = 'Overweight'; color = 'text-amber-500'; }
  else { label = 'Obese'; color = 'text-rose-500'; }
  return (
    <span className={`text-xs font-semibold ${color}`}>
      BMI {bmi} — {label}
    </span>
  );
}

export default function SymptomForm({ values, onChange }) {
  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...values, [name]: value });
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...values, [name]: value === '' ? '' : Number(value) });
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    onChange({ ...values, [name]: checked ? 1 : 0 });
  };

  const bmi = computeBmi(values.weight_kg, values.height_cm);

  return (
    <div className="card p-6 mt-6 text-left">
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          Symptom & Demographics Questionnaire
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Providing additional details improves prediction accuracy by fusing image analysis with health indicators.
        </p>
      </div>

      {/* Demographics & Lifestyle Selects */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-6">
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Gender
          </label>
          <select
            name="gender"
            value={values.gender}
            onChange={handleSelectChange}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-primary focus:outline-none"
          >
            {CATEGORICAL_OPTIONS.gender.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Smoking Status
          </label>
          <select
            name="smoking_status"
            value={values.smoking_status}
            onChange={handleSelectChange}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-primary focus:outline-none"
          >
            {CATEGORICAL_OPTIONS.smoking_status.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Alcohol Consumption
          </label>
          <select
            name="alcohol_consumption"
            value={values.alcohol_consumption}
            onChange={handleSelectChange}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-primary focus:outline-none"
          >
            {CATEGORICAL_OPTIONS.alcohol_consumption.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Exercise Level
          </label>
          <select
            name="exercise_level"
            value={values.exercise_level}
            onChange={handleSelectChange}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-primary focus:outline-none"
          >
            {CATEGORICAL_OPTIONS.exercise_level.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Diet Type
          </label>
          <select
            name="diet_type"
            value={values.diet_type}
            onChange={handleSelectChange}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-primary focus:outline-none"
          >
            {CATEGORICAL_OPTIONS.diet_type.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Sun Exposure
          </label>
          <select
            name="sun_exposure"
            value={values.sun_exposure}
            onChange={handleSelectChange}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-primary focus:outline-none"
          >
            {CATEGORICAL_OPTIONS.sun_exposure.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Numeric Inputs */}
      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Age (years)
          </label>
          <input
            type="number"
            name="age"
            min="1"
            max="120"
            value={values.age}
            onChange={handleNumberChange}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Weight (kg)
          </label>
          <input
            type="number"
            name="weight_kg"
            step="0.5"
            min="20"
            max="300"
            value={values.weight_kg}
            onChange={handleNumberChange}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Height (cm)
          </label>
          <input
            type="number"
            name="height_cm"
            step="1"
            min="50"
            max="250"
            value={values.height_cm}
            onChange={handleNumberChange}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-primary focus:outline-none"
          />
          {bmi !== null && (
            <div className="mt-1.5">
              <BmiBadge bmi={bmi} />
            </div>
          )}
        </div>
      </div>

      {/* Symptom Checkboxes */}
      <div>
        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-3">
          Experienced Symptoms (Check all that apply)
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          {SYMPTOM_FLAGS.map(({ id, label }) => (
            <label
              key={id}
              className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary-200 transition-colors cursor-pointer bg-slate-50/50 dark:bg-slate-800/50"
            >
              <input
                type="checkbox"
                name={id}
                checked={Boolean(values[id])}
                onChange={handleCheckboxChange}
                className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-slate-700 dark:text-slate-300">{label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
