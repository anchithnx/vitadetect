"""
Auth data-access + logic. Mirrors report_service.py's pattern: MongoDB's
`users` collection when MONGO_URI is set, in-memory fallback otherwise.

Tokens here are intentionally simple opaque strings (not JWT) to match the
project's "mock now, swap later" philosophy — swap `issue_token` /
`user_from_token` for real JWT (e.g. PyJWT) when adding production auth.
"""
import uuid
from werkzeug.security import generate_password_hash, check_password_hash

from services.mongo_service import get_db

_MEMORY_USERS = []       # [{id, name, email, password_hash}]
_MEMORY_TOKENS = {}      # {token: user_id}


def _public_user(user: dict) -> dict:
    return {"id": user["id"], "name": user["name"], "email": user["email"]}


def find_user_by_email(email: str):
    db = get_db()
    if db is not None:
        return db.users.find_one({"email": email.lower()}, {"_id": 0})
    return next((u for u in _MEMORY_USERS if u["email"].lower() == email.lower()), None)


def create_user(name: str, email: str, password: str) -> dict:
    if find_user_by_email(email):
        raise ValueError("An account with this email already exists.")

    user = {
        "id": f"user_{uuid.uuid4().hex[:10]}",
        "name": name,
        "email": email.lower(),
        "password_hash": generate_password_hash(password),
    }

    db = get_db()
    if db is not None:
        db.users.insert_one(dict(user))
    else:
        _MEMORY_USERS.append(user)

    return _public_user(user)


def authenticate(email: str, password: str) -> dict:
    user = find_user_by_email(email)
    if not user or not check_password_hash(user["password_hash"], password):
        raise ValueError("Invalid email or password.")
    return _public_user(user)


def issue_token(user_id: str) -> str:
    token = f"tok_{uuid.uuid4().hex}"
    db = get_db()
    if db is not None:
        db.tokens.insert_one({"token": token, "user_id": user_id})
    else:
        _MEMORY_TOKENS[token] = user_id
    return token


def user_from_token(token: str):
    db = get_db()
    if db is not None:
        record = db.tokens.find_one({"token": token}, {"_id": 0})
        if not record:
            return None
        return db.users.find_one({"id": record["user_id"]}, {"_id": 0, "password_hash": 0})
    user_id = _MEMORY_TOKENS.get(token)
    if not user_id:
        return None
    user = next((u for u in _MEMORY_USERS if u["id"] == user_id), None)
    return _public_user(user) if user else None
