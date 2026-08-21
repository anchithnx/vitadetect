from flask import jsonify

from services.report_service import list_reports, get_report, delete_report


def handle_history():
    """GET /api/history — list of past reports, most recent first."""
    reports = list_reports()
    summary = [
        {
            "id": r.get("id"),
            "date": r.get("date"),
            "prediction": r.get("prediction"),
            "confidence": r.get("confidence"),
            "severity": r.get("severity"),
            "status": r.get("status", "Completed"),
        }
        for r in reports
    ]
    return jsonify(summary), 200


def handle_get_report(report_id):
    """GET /api/report/<id> — full report detail."""
    report = get_report(report_id)
    if not report:
        return jsonify({"message": "Report not found."}), 404
    return jsonify(report), 200


def handle_delete_report(report_id):
    """DELETE /api/report/<id>"""
    deleted = delete_report(report_id)
    if not deleted:
        return jsonify({"message": "Report not found."}), 404
    return jsonify({"success": True, "id": report_id}), 200
