"""
MongoDB connection helper.

Set MONGO_URI in the environment to enable persistence. If it's not set,
report_service.py falls back to an in-memory list so the API works out of
the box for local development and demos.

Example .env:
    MONGO_URI=mongodb://localhost:27017
    MONGO_DB_NAME=nutrivision_ai
"""
import os

MONGO_URI = os.getenv('MONGO_URI')
MONGO_DB_NAME = os.getenv('MONGO_DB_NAME', 'nutrivision_ai')

_client = None
_db = None


def get_db():
    """Return a pymongo Database instance, or None if MONGO_URI isn't set."""
    global _client, _db
    if not MONGO_URI:
        return None
    if _db is not None:
        return _db
    from pymongo import MongoClient  # imported lazily so pymongo is optional
    _client = MongoClient(MONGO_URI)
    _db = _client[MONGO_DB_NAME]
    return _db
