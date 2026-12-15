from flask import Blueprint
from controllers.upload_controller import handle_upload

upload_bp = Blueprint('upload', __name__)
upload_bp.post('/upload')(handle_upload)
