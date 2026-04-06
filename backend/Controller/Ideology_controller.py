from fastapi import HTTPException
from configration import ideology_collection, format_doc
from models.Ideology_model import IdeologySchema
from typing import Optional

async def create_ideology(data: IdeologySchema):
    ideology_data = data.dict(by_alias=True)
    try:
        result = await ideology_collection.insert_one(ideology_data)
        return {"status": "success", "id": str(result.inserted_id)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")

async def fetch_user_ideologies(email: Optional[str] = None):
    query = {"email": email} if email else {}
    ideologies = []
    async for item in ideology_collection.find(query).sort("submitted_at", -1):
        ideologies.append(format_doc(item))
    return ideologies