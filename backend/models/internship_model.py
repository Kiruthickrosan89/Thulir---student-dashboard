from pydantic import BaseModel
from typing import List, Optional

class InternshipModel(BaseModel):
    title: str
    company: str
    location: str
    stipend: str
    domain: str
    role: str
    description: str
    responsibilities: List[str]
    requirements: List[str]

class InternshipApplication(BaseModel):
 
    email:str
    internshipTitle: str
    company: str
    linkedinUrl: Optional[str] = None
    githubUrl: Optional[str] = None
    skills: List[str]
    interestReason: str