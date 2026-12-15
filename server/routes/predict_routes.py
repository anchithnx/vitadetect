from flask import Blueprint
from controllers.predict_controller import handle_predict

predict_bp = Blueprint('predict', __name__)
predict_bp.post('/predict')(handle_predict)
