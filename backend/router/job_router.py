from fastapi import APIRouter
from models.job_model import JobApplication
from Controller.job_controller import get_all_jobs_logic, submit_job_proposal_logic

router = APIRouter(prefix="/api/jobs", tags=["Part-Time Jobs"])

@router.get("/getalljobs")
async def get_jobs():
    return await get_all_jobs_logic()

@router.post("/jobapply")
async def apply_job(application: JobApplication):
    return await submit_job_proposal_logic(application)