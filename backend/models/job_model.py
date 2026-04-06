from pydantic import BaseModel
from typing import List,Optional

class JobModel(BaseModel):
    title: str
    company: str
    location: str
    pay: str
    domain: str
    shift: str
    description: str
    tasks: List[str]
    requirements: List[str]

class JobApplication(BaseModel):
    email:str
    job_id: str  
    company: str  
    start_date: str
    employment_status: str
    available_hours: int  # Set as int to match your type="number" input
    notes: Optional[str] = None