from fastapi import APIRouter, HTTPException
from typing import List
from model.skills_model import SkillEntry
from controller.skills_controller import create_skills_in_db, get_all_skills_from_db, update_skill_in_db, delete_skill_from_db

router = APIRouter()

@router.post("/")
async def save_skills(skills: List[SkillEntry]):
    count = await create_skills_in_db(skills)
    return {"message": f"Successfully saved {count} skills"}

@router.get("/")
async def get_skills():
    return await get_all_skills_from_db()

@router.put("/{skill_id}")
async def update_skill(skill_id: str, data: dict):
    success = await update_skill_in_db(skill_id, data)
    if not success:
        raise HTTPException(status_code=404, detail="Skill not found or no changes made")
    return {"message": "Skill updated successfully"}

@router.delete("/{skill_id}")
async def delete_skill(skill_id: str):
    success = await delete_skill_from_db(skill_id)
    if not success:
        raise HTTPException(status_code=404, detail="Skill not found")
    return {"message": "Skill deleted successfully"}