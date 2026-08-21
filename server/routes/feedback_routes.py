from flask import Blueprint
from controllers.feedback_controller import handle_feedback

feedback_bp = Blueprint('feedback', __name__)
feedback_bp.post('/feedback')(handle_feedback)
