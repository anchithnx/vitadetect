"""Handles saving and validating uploaded images."""
import os
import uuid
from werkzeug.utils import secure_filename

ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png'}


def is_allowed_file(filename: str) -> bool:
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def save_upload(file_storage, upload_folder: str) -> str:
    """Save a Flask FileStorage to disk with a unique, sanitized filename.

    Returns the absolute path to the saved file.
    """
    if not file_storage or file_storage.filename == '':
        raise ValueError('No file provided.')
    if not is_allowed_file(file_storage.filename):
        raise ValueError('Unsupported file type. Please upload a JPG or PNG image.')

    ext = file_storage.filename.rsplit('.', 1)[1].lower()
    safe_name = f"{uuid.uuid4().hex}.{ext}"
    safe_name = secure_filename(safe_name)
    dest_path = os.path.join(upload_folder, safe_name)
    file_storage.save(dest_path)
    return dest_path
