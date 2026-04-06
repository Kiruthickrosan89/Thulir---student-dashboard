import datetime
from motor.motor_asyncio import AsyncIOMotorClient
from typing import List
from model.skills_model import SkillEntry 
from bson import ObjectId

client = AsyncIOMotorClient("mongodb://localhost:27017")
db = client.student_dashboard
collection = db.additional_skills

async def create_skills_in_db(skills: List[SkillEntry]):
    count = 0
    for skill in skills:
        entry = skill.dict()
        entry["date"] = datetime.datetime.now().strftime("%d/%m/%Y")
        
        # Use update_one with upsert=True to prevent duplicates based on 'title'
        result = await collection.update_one(
            {"title": entry["title"]}, # Search for existing skill with same title
            {"$set": entry},           # If found, update it. If not, set these values.
            upsert=True                # Important: creates new if it doesn't exist
        )
        
        # Count only if it was a new insertion
        if result.upserted_id is not None:
            count += 1
            
    return count

async def get_all_skills_from_db():
    skills = []
    async for skill in collection.find():
        skill["_id"] = str(skill["_id"]) 
        skills.append(skill)
    return skills 

async def update_skill_in_db(skill_id: str, updated_data: dict):
    result = await collection.update_one(
        {"_id": ObjectId(skill_id)}, 
        {"$set": updated_data}
    )
    return result.modified_count   

async def delete_skill_from_db(skill_id: str):
    result = await collection.delete_one({"_id": ObjectId(skill_id)})
    return result.deleted_count > 0