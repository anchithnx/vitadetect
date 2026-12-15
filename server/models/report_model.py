"""
Shape of a report document, stored in MongoDB's `reports` collection
(or in-memory when MONGO_URI is unset). Kept as a plain dict schema
rather than an ORM model to stay lightweight; validate with something
like pydantic if the project grows.

{
    "id": str,                 # e.g. "pred_ab12cd34ef"
    "date": str,                # ISO-8601 timestamp
    "user_id": str | None,      # set once auth is added
    "image_path": str,          # path to the stored upload
    "prediction": str,          # e.g. "Vitamin B12 Deficiency"
    "confidence": int,          # 0-100
    "severity": "Mild" | "Moderate" | "Severe",
    "symptoms": list[str],
    "causes": list[str],
    "foods": list[str],
    "recommendations": list[str],
    "status": str,               # e.g. "Completed"
}
"""
