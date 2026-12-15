import apiClient from './apiClient';
import { getRandomMockPrediction, MOCK_HISTORY } from './mockData';

// ---------------------------------------------------------------------------
// Single switch for going live. When the real TensorFlow/Keras model is
// deployed behind POST /predict, flip this to false (or set
// VITE_USE_MOCK_API=false in .env) and every consumer of this service
// keeps working with zero changes, because the return shape is identical.
// ---------------------------------------------------------------------------
const USE_MOCK = (import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false';

const MOCK_LATENCY_MS = 2600;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const predictionService = {
  /**
   * Upload one or more images and request a deficiency prediction.
   * @param {File | File[]} imageFiles  – one file or array of up to 4 files
   * @param {Object} symptomData        – symptom questionnaire fields
   * @param {(stage: string) => void} onStage – optional progress callback
   */
  async analyze(imageFiles, symptomData = {}, onStage) {
    if (USE_MOCK) {
      const stages = [
        'Uploading images...',
        'Scanning image...',
        'Extracting visual features...',
        'Evaluating symptom questionnaire...',
        'Running neural network fusion...',
        'Generating report...',
      ];
      for (const stage of stages) {
        onStage?.(stage);
        await delay(MOCK_LATENCY_MS / stages.length);
      }
      const result = getRandomMockPrediction();
      return result;
    }

    const formData = new FormData();

    // Normalise: accept a single File or an array of Files
    const files = Array.isArray(imageFiles) ? imageFiles : [imageFiles];
    files.forEach(file => formData.append('image', file));

    // Append all symptom fields to the FormData
    if (symptomData && typeof symptomData === 'object') {
      Object.entries(symptomData).forEach(([key, val]) => {
        formData.append(key, val ?? '');
      });
    }

    onStage?.(`Uploading ${files.length > 1 ? `${files.length} images` : 'image'} & symptoms...`);
    const { data } = await apiClient.post('/predict', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    onStage?.('Generating report...');
    return data;
  },

  async getHistory() {
    if (USE_MOCK) {
      await delay(400);
      return MOCK_HISTORY;
    }
    const { data } = await apiClient.get('/history');
    return data;
  },

  async getReport(id) {
    if (USE_MOCK) {
      await delay(300);
      return getRandomMockPrediction();
    }
    const { data } = await apiClient.get(`/report/${id}`);
    return data;
  },

  async deleteReport(id) {
    if (USE_MOCK) {
      await delay(300);
      return { success: true, id };
    }
    const { data } = await apiClient.delete(`/report/${id}`);
    return data;
  },

  async sendFeedback(payload) {
    if (USE_MOCK) {
      await delay(300);
      return { success: true };
    }
    const { data } = await apiClient.post('/feedback', payload);
    return data;
  },
};

export default predictionService;
