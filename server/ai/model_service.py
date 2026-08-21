"""
Model service abstraction connecting TensorFlow image classifier and MLP symptom classifier
with per-class confidence fusion.
"""
import json
import os
import random
import uuid
from datetime import datetime, timezone
import joblib
import numpy as np
import pandas as pd
from PIL import Image
import tensorflow as tf

from .content_map import CONTENT_MAP

USE_MOCK_MODEL = os.getenv('USE_MOCK_MODEL', 'false').lower() == 'true'

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH_IMAGE = os.getenv(
    'MODEL_PATH_IMAGE', os.path.join(BASE_DIR, 'models', 'best_model.keras')
)
MODEL_PATH_SYMPTOM = os.getenv(
    'MODEL_PATH_SYMPTOM',
    os.path.join(BASE_DIR, 'models', 'symptom_model', 'symptom_model_mlp.keras'),
)
PREPROCESSOR_PATH = os.getenv(
    'PREPROCESSOR_PATH',
    os.path.join(BASE_DIR, 'models', 'symptom_model', 'preprocessor.joblib'),
)
FEATURE_SCHEMA_PATH = os.getenv(
    'FEATURE_SCHEMA_PATH',
    os.path.join(BASE_DIR, 'models', 'symptom_model', 'feature_schema.json'),
)

CLASSES = [
    "Normal",
    "Vitamin A deficiency",
    "Vitamin B-12 deficiency",
    "Vitamin C deficiency",
    "Vitamin D deficiency",
]

FUSION_WEIGHTS = {
    "Normal":                  {"image": 0.520, "symptom": 0.480},
    "Vitamin A deficiency":    {"image": 0.567, "symptom": 0.433},
    "Vitamin B-12 deficiency": {"image": 0.484, "symptom": 0.516},
    "Vitamin C deficiency":    {"image": 0.663, "symptom": 0.337},
    "Vitamin D deficiency":    {"image": 0.400, "symptom": 0.600},
}

# Load models and preprocessor ONCE at module import time
image_model = None
symptom_model = None
preprocessor = None
feature_schema = None

if not USE_MOCK_MODEL:
    try:
        image_model = tf.keras.models.load_model(MODEL_PATH_IMAGE, compile=False)
        symptom_model = tf.keras.models.load_model(MODEL_PATH_SYMPTOM, compile=False)
        preprocessor = joblib.load(PREPROCESSOR_PATH)
        with open(FEATURE_SCHEMA_PATH, 'r') as f:
            feature_schema = json.load(f)
    except Exception as err:
        print(f"Warning: Failed loading real AI models ({err}). Falling back to mock mode if needed.")

MOCK_CLASSES = [
    {
        "prediction": "Vitamin B-12 deficiency",
        "severity": "Moderate",
        "symptoms": CONTENT_MAP["Vitamin B-12 deficiency"]["symptoms"],
        "causes": CONTENT_MAP["Vitamin B-12 deficiency"]["causes"],
        "foods": CONTENT_MAP["Vitamin B-12 deficiency"]["foods"],
        "recommendations": CONTENT_MAP["Vitamin B-12 deficiency"]["recommendations"],
    },
    {
        "prediction": "Vitamin D deficiency",
        "severity": "Low",
        "symptoms": CONTENT_MAP["Vitamin D deficiency"]["symptoms"],
        "causes": CONTENT_MAP["Vitamin D deficiency"]["causes"],
        "foods": CONTENT_MAP["Vitamin D deficiency"]["foods"],
        "recommendations": CONTENT_MAP["Vitamin D deficiency"]["recommendations"],
    },
    {
        "prediction": "Vitamin A deficiency",
        "severity": "High",
        "symptoms": CONTENT_MAP["Vitamin A deficiency"]["symptoms"],
        "causes": CONTENT_MAP["Vitamin A deficiency"]["causes"],
        "foods": CONTENT_MAP["Vitamin A deficiency"]["foods"],
        "recommendations": CONTENT_MAP["Vitamin A deficiency"]["recommendations"],
    },
]


def fuse(image_probs, symptom_probs, class_names, fusion_weights):
    """
    Agreement-aware fusion:
      - If both models agree on the top class, blend normally (safe -- no
        conflict to dilute).
      - If they disagree, don't blend and renormalize (that's what caused the
        dilution problem). Instead, compute an "authority score" for each
        model's own top pick -- its own confidence times its fusion weight
        for that specific class -- and let the higher authority score win
        outright, using that model's RAW (undiluted) confidence as the final
        number. Always flag disagreement regardless of which model wins, so
        the conflict is visible rather than hidden inside an averaged number.
    """
    image_top_idx = int(np.argmax(image_probs))
    symptom_top_idx = int(np.argmax(symptom_probs))
    image_top_class = class_names[image_top_idx]
    symptom_top_class = class_names[symptom_top_idx]

    if image_top_idx == symptom_top_idx:
        # Agreement -- normal per-class weighted blend, safe since there's no
        # conflict for it to dilute
        fused = np.zeros(len(class_names))
        for i, c in enumerate(class_names):
            w = fusion_weights[c]
            fused[i] = w["image"] * image_probs[i] + w["symptom"] * symptom_probs[i]
        fused = fused / fused.sum()

        predicted_idx = image_top_idx
        confidence = float(fused[predicted_idx])
        flag_uncertain = False
        winning_model = "both (agreement)"
    else:
        # Disagreement -- arbitrate by authority score, don't blend
        image_authority = image_probs[image_top_idx] * fusion_weights[image_top_class]["image"]
        symptom_authority = symptom_probs[symptom_top_idx] * fusion_weights[symptom_top_class]["symptom"]

        if image_authority >= symptom_authority:
            predicted_idx = image_top_idx
            confidence = float(image_probs[image_top_idx])   # raw, undiluted
            winning_model = "image"
        else:
            predicted_idx = symptom_top_idx
            confidence = float(symptom_probs[symptom_top_idx])   # raw, undiluted
            winning_model = "symptom"

        flag_uncertain = True   # always flag genuine disagreement, regardless of confidence

        # still compute the blended view for the breakdown field, for transparency --
        # just don't use it to determine predicted_class or confidence
        fused = np.zeros(len(class_names))
        for i, c in enumerate(class_names):
            w = fusion_weights[c]
            fused[i] = w["image"] * image_probs[i] + w["symptom"] * symptom_probs[i]
        fused = fused / fused.sum()

    return {
        "predicted_class": class_names[predicted_idx],
        "confidence": confidence,
        "winning_model": winning_model,
        "flag_uncertain": flag_uncertain,
        "image_model_prediction": image_top_class,
        "image_model_confidence": float(image_probs[image_top_idx]),
        "symptom_model_prediction": symptom_top_class,
        "symptom_model_confidence": float(symptom_probs[symptom_top_idx]),
        "breakdown": {c: float(fused[i]) for i, c in enumerate(class_names)},
    }


def _mock_predict() -> dict:
    cls_name = random.choice(list(CONTENT_MAP.keys()))
    content = CONTENT_MAP[cls_name]
    confidence = random.randint(75, 94)
    if cls_name == "Normal":
        severity = "None"
    elif confidence >= 70:
        severity = "High"
    elif confidence >= 45:
        severity = "Moderate"
    else:
        severity = "Low"

    # Fake breakdown (fused)
    remaining = 1.0 - confidence / 100.0
    breakdown = {c: round(remaining / (len(CLASSES) - 1), 4) for c in CLASSES}
    breakdown[cls_name] = round(confidence / 100.0, 4)

    # Fake per-model breakdowns (slight variance to simulate model differences)
    def _jitter(base: dict, winner: str) -> dict:
        result = {}
        for k, v in base.items():
            delta = random.uniform(-0.06, 0.06)
            result[k] = max(0.0, round(v + delta, 4))
        # Re-normalise
        total = sum(result.values()) or 1.0
        result = {k: round(v / total, 4) for k, v in result.items()}
        return result

    image_breakdown = _jitter(breakdown, cls_name)
    symptom_breakdown = _jitter(breakdown, cls_name)

    img_top = max(image_breakdown, key=image_breakdown.get)
    sym_top = max(symptom_breakdown, key=symptom_breakdown.get)

    if img_top == sym_top:
        winning_model = "both (agreement)"
        flag_uncertain = False
    else:
        winning_model = "image" if image_breakdown[img_top] >= symptom_breakdown[sym_top] else "symptom"
        flag_uncertain = True

    img_conf = int(round(image_breakdown[img_top] * 100))
    sym_conf = int(round(symptom_breakdown[sym_top] * 100))

    recommendations = list(content["recommendations"])
    if flag_uncertain:
        recommendations.insert(
            0,
            "Image and symptom analysis show some disagreement -- please consult "
            "a healthcare professional for a confident assessment."
        )

    return {
        "id": f"pred_{uuid.uuid4().hex[:10]}",
        "date": datetime.now(timezone.utc).isoformat(),
        "prediction": cls_name,
        "confidence": confidence,
        "severity": severity,
        "winning_model": winning_model,
        "flag_uncertain": flag_uncertain,
        "image_model_prediction": img_top,
        "image_model_confidence": img_conf,
        "symptom_model_prediction": sym_top,
        "symptom_model_confidence": sym_conf,
        "image_prediction": img_top,
        "image_confidence": img_conf,
        "symptom_prediction": sym_top,
        "symptom_confidence": sym_conf,
        "symptoms": list(content["symptoms"]),
        "causes": list(content["causes"]),
        "foods": list(content["foods"]),
        "recommendations": recommendations,
        "lifestyle": list(content.get("lifestyle", [])),
        "supplements": list(content.get("supplements", [])),
        "recoveryTimeline": content.get("recovery_timeline") or content.get("recoveryTimeline", ""),
        "recovery_timeline": content.get("recovery_timeline") or content.get("recoveryTimeline", ""),
        "dashboard": dict(content.get("dashboard", {})),
        "breakdown": breakdown,
        "image_breakdown": image_breakdown,
        "symptom_breakdown": symptom_breakdown,
    }


def _predict_single_image_probs(image_path: str) -> np.ndarray:
    """Preprocess one image and return class probabilities using TTA (original + horizontal flip)."""
    img = Image.open(image_path).convert('RGB').resize((256, 256))
    img_array = np.array(img, dtype=np.float32)  # Leave in [0, 255] float32

    # Batch of 2: original image and left-right flipped image
    flipped_img = np.fliplr(img_array)
    batch = np.stack([img_array, flipped_img], axis=0)

    preds = image_model.predict(batch, verbose=0)
    avg_probs = np.mean(preds, axis=0)
    return avg_probs


def get_image_probs_multi(image_paths: list) -> np.ndarray:
    """
    Runs each uploaded photo through the model independently (with TTA flip),
    then combines them with CONFIDENCE-WEIGHTED averaging.

    A photo the model reads confidently (e.g. a clear eye shot for Vitamin A)
    gets more weight than an ambiguous or irrelevant photo, so it contributes
    signal rather than noise. Works identically to the old single-image path
    when only one path is provided.
    """
    all_probs = []
    all_weights = []

    for image_path in image_paths:
        probs = _predict_single_image_probs(image_path)
        confidence = float(np.max(probs))  # how decisive THIS photo's read was
        all_probs.append(probs)
        all_weights.append(confidence)

    all_probs = np.array(all_probs)
    all_weights = np.array(all_weights)
    combined = np.average(all_probs, axis=0, weights=all_weights)
    return combined


def predict_symptom_probs(symptom_data: dict) -> np.ndarray:
    """Preprocess symptom input row and predict class probabilities via symptom MLP."""
    if feature_schema is None:
        raise ValueError("Feature schema not loaded.")

    cat_cols = feature_schema.get("categorical", [])
    num_cols = feature_schema.get("numeric", [])
    sym_cols = feature_schema.get("symptom_flags", [])

    row = {}
    for col in cat_cols:
        row[col] = [str(symptom_data.get(col, ""))]
    for col in num_cols:
        val = symptom_data.get(col, 0)
        try:
            row[col] = [float(val)]
        except (ValueError, TypeError):
            row[col] = [0.0]
    for col in sym_cols:
        val = symptom_data.get(col, 0)
        row[col] = [1 if str(val).lower() in ("1", "true", "yes") else 0]

    df = pd.DataFrame(row)
    # Ensure correct column order per schema
    expected_order = cat_cols + num_cols + sym_cols
    df = df[expected_order]

    transformed = preprocessor.transform(df)
    preds = symptom_model.predict(transformed, verbose=0)[0]
    return preds


def predict_from_image(image_paths, symptom_data: dict = None) -> dict:
    """
    Run inference on one or more images and symptoms, fuse predictions, and
    return the final result dict.

    `image_paths` can be a single path string (backwards-compatible) or a
    list of 1-4 path strings for multi-image confidence-weighted prediction.
    """
    if USE_MOCK_MODEL or image_model is None or symptom_model is None:
        return _mock_predict()

    if symptom_data is None:
        symptom_data = {}

    # Normalise: accept both a single path string and a list
    if isinstance(image_paths, str):
        image_paths = [image_paths]

    image_probs = get_image_probs_multi(image_paths)
    symptom_probs = predict_symptom_probs(symptom_data)

    # 1. Run agreement-aware fusion
    fusion_result = fuse(image_probs, symptom_probs, CLASSES, FUSION_WEIGHTS)

    predicted_class = fusion_result["predicted_class"]
    confidence = int(round(fusion_result["confidence"] * 100))
    winning_model = fusion_result["winning_model"]
    flag_uncertain = fusion_result["flag_uncertain"]

    # 2. Severity mapping
    if predicted_class == "Normal":
        severity = "None"
    elif confidence >= 70:
        severity = "High"
    elif confidence >= 45:
        severity = "Moderate"
    else:
        severity = "Low"

    # 3. Look up content from CONTENT_MAP
    content = CONTENT_MAP.get(predicted_class, CONTENT_MAP["Normal"])
    symptoms = list(content["symptoms"])
    causes = list(content["causes"])
    foods = list(content["foods"])
    recommendations = list(content["recommendations"])
    lifestyle = list(content.get("lifestyle", []))
    supplements = list(content.get("supplements", []))
    recovery_timeline = content.get("recovery_timeline") or content.get("recoveryTimeline", "")
    dashboard = dict(content.get("dashboard", {}))

    # 4. Check model disagreement warning
    if flag_uncertain:
        warning_msg = (
            "Image and symptom analysis show some disagreement -- please consult "
            "a healthcare professional for a confident assessment."
        )
        recommendations.insert(0, warning_msg)

    # Build response shape matching existing structure + per-model breakdowns
    breakdown = {c_name: float(round(fusion_result["breakdown"][c_name], 4)) for c_name in CLASSES}
    image_breakdown_dict = {c_name: float(round(float(image_probs[i]), 4)) for i, c_name in enumerate(CLASSES)}
    symptom_breakdown_dict = {c_name: float(round(float(symptom_probs[i]), 4)) for i, c_name in enumerate(CLASSES)}

    img_top_name = fusion_result["image_model_prediction"]
    sym_top_name = fusion_result["symptom_model_prediction"]
    img_conf = int(round(fusion_result["image_model_confidence"] * 100))
    sym_conf = int(round(fusion_result["symptom_model_confidence"] * 100))

    return {
        "id": f"pred_{uuid.uuid4().hex[:10]}",
        "date": datetime.now(timezone.utc).isoformat(),
        "prediction": predicted_class,
        "confidence": confidence,
        "severity": severity,
        "winning_model": winning_model,
        "flag_uncertain": flag_uncertain,
        "image_model_prediction": img_top_name,
        "image_model_confidence": img_conf,
        "symptom_model_prediction": sym_top_name,
        "symptom_model_confidence": sym_conf,
        "image_prediction": img_top_name,
        "image_confidence": img_conf,
        "symptom_prediction": sym_top_name,
        "symptom_confidence": sym_conf,
        "symptoms": symptoms,
        "causes": causes,
        "foods": foods,
        "recommendations": recommendations,
        "lifestyle": lifestyle,
        "supplements": supplements,
        "recoveryTimeline": recovery_timeline,
        "recovery_timeline": recovery_timeline,
        "dashboard": dashboard,
        "breakdown": breakdown,
        "image_breakdown": image_breakdown_dict,
        "symptom_breakdown": symptom_breakdown_dict,
    }
