from fastapi import HTTPException
from bson import ObjectId
from configration import (
    Form_collection,
    network_collection,
    items_collection,
    mentors_collection,
    bookings_collection
)

# --- HELPER ---
def mongo_to_dict(obj) -> dict:
    if not obj:
        return None
    obj["id"] = str(obj.get("_id"))
    if "_id" in obj:
        del obj["_id"]
    return obj

# --- STUDENT CONTROLLERS ---
def save_or_update_student(student_data: dict):
    email = student_data.get("email")
    if not email:
        raise HTTPException(status_code=400, detail="Email is required")
    data_to_save = {k: v for k, v in student_data.items() if k != "id"}
    Form_collection.update_one(
        {"email": email},
        {"$set": data_to_save},
        upsert=True
    )
    return {"status": "success", "message": f"Record for {email} processed."}

def get_student(email: str):
    student = Form_collection.find_one({"email": email})
    if student:
        return mongo_to_dict(student)
    raise HTTPException(status_code=404, detail="Student not found")

def delete_student(email: str):
    result = Form_collection.delete_one({"email": email})
    if result.deleted_count > 0:
        return {"status": "success", "message": "Record deleted"}
    raise HTTPException(status_code=404, detail="Record not found")

# --- NETWORK CONTROLLERS ---
def get_network_students():
    students = list(network_collection.find())
    return [mongo_to_dict(s) for s in students]

# --- ITEMS / EVENTS CONTROLLERS ---
def get_all_items():
    items = list(items_collection.find())
    return [mongo_to_dict(i) for i in items]

def get_item_by_id(item_id: str):
    try:
        item = items_collection.find_one({"_id": ObjectId(item_id)})
        if item:
            return mongo_to_dict(item)
        raise HTTPException(status_code=404, detail="Item not found")
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid ID format")

def register_for_item(item_id: str, student_email: str):
    try:
        item = items_collection.find_one({"_id": ObjectId(item_id)})
        if not item:
            raise HTTPException(status_code=404, detail="Item not found")
        items_collection.update_one(
            {"_id": ObjectId(item_id)},
            {"$inc": {"registered": 1}}
        )
        return {"status": "success", "message": f"{student_email} registered successfully."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# --- MENTOR CONTROLLERS ---
def get_all_mentors():
    mentors = list(mentors_collection.find())
    return [mongo_to_dict(m) for m in mentors]

def book_mentor(booking_data: dict):
    try:
        result = bookings_collection.insert_one(booking_data)
        return {"status": "success", "bookingId": str(result.inserted_id)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))