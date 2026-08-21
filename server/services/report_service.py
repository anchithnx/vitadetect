"""Persistence layer for prediction reports.

Uses MongoDB's `reports` collection when MONGO_URI is configured, otherwise
falls back to a process-local in-memory list. Swapping is transparent to
callers (controllers), since both paths expose the same functions.
"""
from services.mongo_service import get_db

_MEMORY_STORE = []


def save_report(report: dict) -> dict:
    db = get_db()
    if db is not None:
        db.reports.insert_one(dict(report))
        return report
    _MEMORY_STORE.insert(0, report)
    return report


def list_reports(limit: int = 50) -> list:
    db = get_db()
    if db is not None:
        docs = db.reports.find({}, {'_id': 0}).sort('date', -1).limit(limit)
        return list(docs)
    return _MEMORY_STORE[:limit]


def get_report(report_id: str):
    db = get_db()
    if db is not None:
        return db.reports.find_one({'id': report_id}, {'_id': 0})
    return next((r for r in _MEMORY_STORE if r.get('id') == report_id), None)


def delete_report(report_id: str) -> bool:
    db = get_db()
    if db is not None:
        result = db.reports.delete_one({'id': report_id})
        return result.deleted_count > 0
    global _MEMORY_STORE
    before = len(_MEMORY_STORE)
    _MEMORY_STORE = [r for r in _MEMORY_STORE if r.get('id') != report_id]
    return len(_MEMORY_STORE) < before
