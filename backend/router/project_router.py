from fastapi import APIRouter,Query
from models.project_model import ProjectApplication
from Controller.project_controller import get_all_projects_logic, submit_project_logic,get_user_project_applications

router = APIRouter(prefix="/api/projects", tags=["Projects"])

@router.get("/getallprojects")
async def get_projects():

    return await get_all_projects_logic()

@router.post("/projectapply")
async def apply_project(application: ProjectApplication):
    
    return await submit_project_logic(application)


@router.get("/myapplications")
async def get_my_applications(email: str = Query(...)):
    return await get_user_project_applications(email)