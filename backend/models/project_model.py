from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class ProjectModel(BaseModel):
    title: str
    startup: str
    duration: str
    type: str 
    domain: str
    tech: List[str]
    description: str
    responsibilities: List[str]

class ProjectApplication(BaseModel):
    email: str
    project_id: str
    company: str  
    portfolio_url: str
    availability: int
    experience: str
    reason: str
    applied_at: Optional[str] = datetime.now().strftime("%Y-%m-%d")