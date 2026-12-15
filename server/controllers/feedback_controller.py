from flask import request, jsonify

from services.mongo_service import get_db

_MEMORY_FEEDBACK = []


def handle_feedback():
    """POST /api/feedback — free-form feedback tied to a report id.

    Body: { "report_id": str, "helpful": bool, "comment": str? }
    """
    payload = request.get_json(silent=True) or {}
    if 'report_id' not in payload:
        return jsonify({"message": "report_id is required."}), 400

    db = get_db()
    if db is not None:
        db.feedback.insert_one(dict(payload))
    else:
        _MEMORY_FEEDBACK.append(payload)

    return jsonify({"success": True}), 201
