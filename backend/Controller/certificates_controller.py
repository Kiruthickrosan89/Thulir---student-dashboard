from pymongo import MongoClient
from bson import ObjectId
from typing import List
from model.certificates_model import CertificateModel

# ── MongoDB connection ──────────────────────────────────────────────────────
MONGO_URI = "mongodb://localhost:27017"
DB_NAME = "student_dashboard"   # ✅ your actual DB name from Compass

client = MongoClient(MONGO_URI)
db = client[DB_NAME]


def get_collection(user_email: str):
    """
    Your DB uses per-user collections like: jency@gmail.com_certificates
    This function returns the correct collection for the given email.
    """
    collection_name = f"{user_email.strip().lower()}_certificates"
    return db[collection_name]


def serialize_certificate(doc: dict) -> dict:
    doc["_id"] = str(doc["_id"])
    return doc


def get_certificates_by_email(user_email: str) -> List[dict]:
    """
    Reads from collection: jency@gmail.com_certificates
    Returns all docs as list of dicts for the frontend cards.
    """
    collection = get_collection(user_email)
    cursor = collection.find(
        {},  # no email filter needed — collection is already user-specific
        {"_id": 1, "title": 1, "date": 1, "type": 1, "org": 1}
    )
    return [serialize_certificate(doc) for doc in cursor]


def create_certificate(data: CertificateModel) -> dict:
    """
    Inserts into: jency@gmail.com_certificates
    """
    collection = get_collection(data.user_email)
    payload = data.model_dump()
    result = collection.insert_one(payload)
    created = collection.find_one({"_id": result.inserted_id})
    return serialize_certificate(created)


def delete_certificate(user_email: str, certificate_id: str) -> bool:
    try:
        collection = get_collection(user_email)
        # Ensure we use ObjectId for the MongoDB filter
        result = collection.delete_one({"_id": ObjectId(certificate_id)})
        return result.deleted_count == 1
    except Exception:
        return False