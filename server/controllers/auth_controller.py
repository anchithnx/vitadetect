from flask import request, jsonify

from services import auth_service


def handle_register():
    """POST /api/auth/register — body: { name, email, password }"""
    payload = request.get_json(silent=True) or {}
    name, email, password = payload.get('name'), payload.get('email'), payload.get('password')

    if not name or not email or not password:
        return jsonify({"message": "name, email, and password are all required."}), 400
    if len(password) < 6:
        return jsonify({"message": "Password must be at least 6 characters."}), 400

    try:
        user = auth_service.create_user(name, email, password)
    except ValueError as e:
        return jsonify({"message": str(e)}), 409

    token = auth_service.issue_token(user['id'])
    return jsonify({"user": user, "token": token}), 201


def handle_login():
    """POST /api/auth/login — body: { email, password }"""
    payload = request.get_json(silent=True) or {}
    email, password = payload.get('email'), payload.get('password')

    if not email or not password:
        return jsonify({"message": "email and password are required."}), 400

    try:
        user = auth_service.authenticate(email, password)
    except ValueError as e:
        return jsonify({"message": str(e)}), 401

    token = auth_service.issue_token(user['id'])
    return jsonify({"user": user, "token": token}), 200


def handle_me():
    """GET /api/auth/me — reads Authorization: Bearer <token>"""
    auth_header = request.headers.get('Authorization', '')
    token = auth_header.split(' ', 1)[1] if auth_header.startswith('Bearer ') else None
    if not token:
        return jsonify({"message": "Missing bearer token."}), 401

    user = auth_service.user_from_token(token)
    if not user:
        return jsonify({"message": "Invalid or expired token."}), 401

    return jsonify({"user": user}), 200
