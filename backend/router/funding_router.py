from fastapi import APIRouter, Body
from datetime import datetime
from configration import funding_collection, format_doc

router = APIRouter(tags=["Funding"])

@router.post("/submit-funding")
async def submit_funding_request(data: dict = Body(...)):
    if "_id" in data: del data["_id"]
    data["submitted_at"] = datetime.utcnow().isoformat()
    data["status"] = "Under Review"
    result = await funding_collection.insert_one(data)
    return {"message": "Funding request submitted successfully", "request_id": str(result.inserted_id)}

@router.get("/funding-requests")
def get_all_funding(): # 1. Removed 'async'
    try:
        # 2. In sync pymongo, .find() returns a cursor immediately
        cursor = funding_collection.find({}).sort("submitted_at", -1).limit(100)
        
        # 3. Convert the cursor to a list directly (no 'await' or 'to_list')
        requests = list(cursor)
        
        # 4. Format and return
        return [format_doc(req) for req in requests]
    except Exception as e:
        print(f"Funding Fetch Error: {e}")
        return []