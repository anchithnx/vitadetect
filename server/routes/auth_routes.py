from flask import Blueprint
from controllers.auth_controller import handle_register, handle_login, handle_me

auth_bp = Blueprint('auth', __name__)
auth_bp.post('/auth/register')(handle_register)
auth_bp.post('/auth/login')(handle_login)
auth_bp.get('/auth/me')(handle_me)
