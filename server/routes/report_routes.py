from flask import Blueprint
from controllers.report_controller import handle_history, handle_get_report, handle_delete_report

report_bp = Blueprint('report', __name__)
report_bp.get('/history')(handle_history)
report_bp.get('/report/<report_id>')(handle_get_report)
report_bp.delete('/report/<report_id>')(handle_delete_report)
