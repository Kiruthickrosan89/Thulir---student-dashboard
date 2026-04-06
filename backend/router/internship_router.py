from fastapi import APIRouter,Query
from models.internship_model import InternshipApplication
from Controller.internship_controller  import get_all_internships_logic, submit_internship_application_logic,get_user_internship_applications

router = APIRouter(prefix="/api/internships", tags=["Internships"])

@router.get("/getallinternships")
async def get_internships():
    return await get_all_internships_logic()

@router.post("/internapply")
async def apply_internship(application: InternshipApplication):
    print(application)
    return await submit_internship_application_logic(application)

@router.get("/myapplications")
async def get_my_applications(email: str = Query(...)):
    return await get_user_internship_applications(email)