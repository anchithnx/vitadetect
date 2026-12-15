// Mock AI responses. Shaped EXACTLY like what POST /predict will return once
// the real TensorFlow/Keras model is wired in on the backend, so swapping
// predictionService's USE_MOCK flag is the only change needed later.

export const MOCK_PREDICTIONS = [
  {
    id: 'pred_b12',
    prediction: 'Vitamin B12 Deficiency',
    confidence: 94,
    severity: 'Moderate',
    scannedRegion: 'Face & Nails',
    symptoms: ['Fatigue', 'Pale Skin', 'Mouth Ulcers', 'Weakness', 'Hair Loss', 'Dry Skin', 'Blurred Vision', 'Numb Hands'],
    causes: ['Poor diet', 'Lack of fruits and animal products', 'Poor absorption', 'Digestive disorders', 'Pregnancy', 'Low sunlight exposure'],
    foods: [
      { name: 'Eggs', grams: '2 eggs/day' },
      { name: 'Milk', grams: '250 ml/day' },
      { name: 'Fish', grams: '150 g, 3x/week' },
      { name: 'Spinach', grams: '1 cup/day' },
      { name: 'Beans', grams: '1 cup/day' },
      { name: 'Chicken', grams: '150 g, 3x/week' },
    ],
    lifestyle: ['Drink more water', 'Exercise regularly', 'Sleep 7–8 hours', 'Reduce processed foods', 'Increase protein intake', 'Get 15 min of sunlight', 'Manage stress'],
    supplements: [
      { name: 'Vitamin B12', dose: '500–1000 mcg/day' },
      { name: 'Folic Acid', dose: '400 mcg/day' },
    ],
    recoveryTimeline: [
      { week: 'Week 1', milestone: 'Energy levels begin to stabilize' },
      { week: 'Week 2', milestone: 'Reduced fatigue and improved focus' },
      { week: 'Week 4', milestone: 'Skin tone and hair health improve' },
      { week: 'Week 8', milestone: 'Blood markers approach normal range' },
    ],
    breakdown: [
      { name: 'Vitamin B12', value: 94 },
      { name: 'Iron', value: 4 },
      { name: 'Others', value: 2 },
    ],
    recommendations: ['Eat leafy vegetables', 'Increase protein intake', 'Consult a doctor'],
    dashboard: { water: 62, protein: 48, iron: 55, vitaminD: 40, vitaminB12: 30, vitaminC: 70, fiber: 58, calcium: 65 },
  },
  {
    id: 'pred_vitd',
    prediction: 'Vitamin D Deficiency',
    confidence: 88,
    severity: 'Mild',
    scannedRegion: 'Skin',
    symptoms: ['Bone Pain', 'Muscle Weakness', 'Fatigue', 'Mood Changes', 'Slow Wound Healing'],
    causes: ['Low sunlight exposure', 'Limited outdoor activity', 'Darker skin pigmentation', 'Poor diet'],
    foods: [
      { name: 'Fish', grams: '150 g, 3x/week' },
      { name: 'Mushrooms', grams: '1 cup/day' },
      { name: 'Eggs', grams: '2 eggs/day' },
      { name: 'Milk', grams: '250 ml/day' },
    ],
    lifestyle: ['Get 15–20 min of sunlight daily', 'Exercise regularly', 'Sleep 7–8 hours', 'Increase protein intake'],
    supplements: [{ name: 'Vitamin D3', dose: '1000–2000 IU/day' }],
    recoveryTimeline: [
      { week: 'Week 1', milestone: 'Sunlight and diet routine established' },
      { week: 'Week 2', milestone: 'Muscle discomfort begins to ease' },
      { week: 'Week 4', milestone: 'Noticeable mood and energy improvement' },
      { week: 'Week 8', milestone: 'Vitamin D levels approach normal range' },
    ],
    breakdown: [
      { name: 'Vitamin D', value: 88 },
      { name: 'Calcium', value: 8 },
      { name: 'Others', value: 4 },
    ],
    recommendations: ['Spend more time outdoors', 'Add fatty fish to your diet', 'Consult a doctor'],
    dashboard: { water: 55, protein: 60, iron: 62, vitaminD: 25, vitaminB12: 58, vitaminC: 65, fiber: 50, calcium: 48 },
  },
  {
    id: 'pred_iron',
    prediction: 'Iron Deficiency (Anemia)',
    confidence: 91,
    severity: 'Moderate',
    scannedRegion: 'Nails & Eyes',
    symptoms: ['Pale Skin', 'Fatigue', 'Brittle Nails', 'Shortness of Breath', 'Dizziness', 'Cold Hands'],
    causes: ['Low iron intake', 'Blood loss', 'Poor absorption', 'Pregnancy', 'Rapid growth in teens'],
    foods: [
      { name: 'Spinach', grams: '1 cup/day' },
      { name: 'Beans', grams: '1 cup/day' },
      { name: 'Chicken', grams: '150 g, 3x/week' },
      { name: 'Broccoli', grams: '1 cup/day' },
      { name: 'Nuts', grams: '30 g/day' },
    ],
    lifestyle: ['Pair iron-rich food with Vitamin C', 'Reduce tea/coffee with meals', 'Exercise regularly', 'Sleep 7–8 hours'],
    supplements: [{ name: 'Iron', dose: '18–27 mg/day' }, { name: 'Vitamin C', dose: '65–90 mg/day' }],
    recoveryTimeline: [
      { week: 'Week 1', milestone: 'Dietary iron intake increased' },
      { week: 'Week 2', milestone: 'Slight improvement in energy' },
      { week: 'Week 4', milestone: 'Reduced dizziness and better stamina' },
      { week: 'Week 8', milestone: 'Iron stores approach normal range' },
    ],
    breakdown: [
      { name: 'Iron', value: 91 },
      { name: 'Vitamin B12', value: 6 },
      { name: 'Others', value: 3 },
    ],
    recommendations: ['Add iron-rich leafy greens', 'Combine with citrus for absorption', 'Consult a doctor'],
    dashboard: { water: 58, protein: 52, iron: 22, vitaminD: 55, vitaminB12: 60, vitaminC: 68, fiber: 54, calcium: 60 },
  },
];

export function getRandomMockPrediction() {
  const base = MOCK_PREDICTIONS[Math.floor(Math.random() * MOCK_PREDICTIONS.length)];
  return {
    ...base,
    id: `${base.id}_${Date.now()}`,
    date: new Date().toISOString(),
  };
}

export const MOCK_HISTORY = MOCK_PREDICTIONS.map((p, i) => ({
  id: p.id,
  date: new Date(Date.now() - (i + 1) * 1000 * 60 * 60 * 24 * 6).toISOString(),
  prediction: p.prediction,
  confidence: p.confidence,
  severity: p.severity,
  status: 'Completed',
}));
