from datetime import datetime
from configration import funding_collection, format_doc

async def create_funding_request(data: dict):
    if "_id" in data:
        del data["_id"]
    data["submitted_at"] = datetime.utcnow().isoformat()
    data["status"] = "Under Review"
    result = await funding_collection.insert_one(data)
    return {"message": "Funding request submitted", "request_id": str(result.inserted_id)}

async def list_funding_requests():
    cursor = funding_collection.find({}).sort("submitted_at", -1)
    requests = await cursor.to_list(length=100)
    return [format_doc(req) for req in requests]