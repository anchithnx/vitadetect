from flask import request, jsonify, current_app

from services.storage_service import save_upload
from services.report_service import save_report
from ai.model_service import predict_from_image

REQUIRED_CATEGORICAL = [
    "gender",
    "smoking_status",
    "alcohol_consumption",
    "exercise_level",
    "diet_type",
    "sun_exposure",
    "income_level",
    "latitude_region",
]

REQUIRED_NUMERIC = ["age", "bmi"]

VALID_CATEGORIES = {
    "gender": ["Female", "Male"],
    "smoking_status": ["Current", "Former", "Never"],
    "alcohol_consumption": ["Heavy", "Moderate", "Unknown"],
    "exercise_level": ["Active", "Light", "Moderate", "Sedentary"],
    "diet_type": ["Omnivore", "Pescatarian", "Vegan", "Vegetarian"],
    "sun_exposure": ["High", "Low", "Moderate"],
    "income_level": ["High", "Low", "Middle"],
    "latitude_region": ["High", "Low", "Mid"],
}


def handle_predict():
    """POST /api/predict — accepts multipart/form-data with 1-4 `image` files and symptom fields."""
    image_files = request.files.getlist('image')
    if not image_files or all(f.filename == '' for f in image_files):
        return jsonify({"message": "No image file provided under the 'image' field."}), 400
    if len(image_files) > 4:
        return jsonify({"message": "A maximum of 4 images can be uploaded at once."}), 400

    # Extract symptom form data from request.form
    symptom_data = {}

    # Check required categorical fields if provided (when not in pure mock mode)
    missing_fields = []
    for cat in REQUIRED_CATEGORICAL:
        val = request.form.get(cat)
        if val is None or val == "":
            missing_fields.append(cat)
        else:
            symptom_data[cat] = val

    for num in REQUIRED_NUMERIC:
        val = request.form.get(num)
        if val is None or val == "":
            missing_fields.append(num)
        else:
            try:
                symptom_data[num] = float(val)
            except ValueError:
                return jsonify({"message": f"Invalid numeric value for {num}: '{val}'"}), 400

    # If any required fields are missing, return 400 (unless it's a fallback request without symptoms)
    if missing_fields:
        return jsonify({
            "message": f"Missing required symptom fields: {', '.join(missing_fields)}"
        }), 400

    # Collect symptom flag booleans (0 or 1)
    symptom_flags = [
        "has_night_blindness",
        "has_fatigue",
        "has_bleeding_gums",
        "has_bone_pain",
        "has_muscle_weakness",
        "has_numbness_tingling",
        "has_memory_problems",
        "has_pale_skin",
    ]
    for flag in symptom_flags:
        val = request.form.get(flag, "0")
        symptom_data[flag] = 1 if str(val).lower() in ("1", "true", "yes", "on") else 0

    try:
        saved_paths = []
        for img_file in image_files:
            saved_paths.append(save_upload(img_file, current_app.config['UPLOAD_FOLDER']))
    except ValueError as e:
        return jsonify({"message": str(e)}), 400

    try:
        result = predict_from_image(saved_paths, symptom_data)
    except NotImplementedError as e:
        return jsonify({"message": str(e)}), 501
    except Exception as e:
        return jsonify({"message": f"Prediction error: {str(e)}"}), 500

    result['image_path'] = saved_paths[0]  # keep first path for report schema back-compat
    result['image_paths'] = saved_paths
    result['status'] = 'Completed'
    save_report(result)

    return jsonify(result), 200
