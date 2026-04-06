from pydantic import BaseModel
from typing import Optional

class CourseApplication(BaseModel):
    courseTitle: str
    organization: str
    fullName: str
    mobileNumber: str
    email: str
    dob: str
    address: str
    skillLevel: Optional[str] = "Beginner"
    reason: Optional[str] = "Career Growth"