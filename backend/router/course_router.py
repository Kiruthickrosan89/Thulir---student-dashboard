from fastapi import APIRouter, HTTPException
# Change 'model' to 'models' (plural)
from models.course_model import CourseApplication
from Controller.course_controller import save_course_application, get_all_applications, get_user_applications
router = APIRouter()

@router.post("") 
async def apply_for_course(application: CourseApplication):
    app_id, col_name = await save_course_application(application)
    return {
        "message": f"Application saved in collection: {col_name}",
        "application_id": app_id
    }

@router.get("/list")
async def list_apps(org: str, course: str):
    return await get_all_applications(org, course)

@router.get("/user-apps/{email}")
async def fetch_by_user(email: str):
    apps = await get_user_applications(email)
    if not apps:
        return [] 
    return apps