from flask import request, jsonify, current_app

from services.storage_service import save_upload


def handle_upload():
    """POST /api/upload — saves an image without running prediction.

    Useful if the frontend ever needs to upload first and trigger analysis
    separately (e.g. a queued/async pipeline).
    """
    if 'image' not in request.files:
        return jsonify({"message": "No image file provided under the 'image' field."}), 400

    try:
        saved_path = save_upload(request.files['image'], current_app.config['UPLOAD_FOLDER'])
    except ValueError as e:
        return jsonify({"message": str(e)}), 400

    return jsonify({"message": "Upload successful.", "path": saved_path}), 201
