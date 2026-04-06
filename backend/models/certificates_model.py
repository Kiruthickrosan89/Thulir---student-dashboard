from pydantic import BaseModel, Field
from typing import Optional


class CertificateModel(BaseModel):
    user_email: str = Field(..., description="Email of the user who owns this certificate")
    title: str = Field(..., description="Certificate or skill title shown on the card")
    date: str = Field(..., description="Date of the certificate, e.g. '2024-01-15'")
    type: str = Field(..., description="Type of certificate, e.g. 'Course', 'Skill', 'Achievement'")
    org: Optional[str] = Field(None, description="Issuing organization name")

    class Config:
        json_schema_extra = {
            "example": {
                "user_email": "student@example.com",
                "title": "Python for Data Science",
                "date": "2024-03-10",
                "type": "Course",
                "org": "Coursera"
            }
        }


class CertificateResponse(BaseModel):
    _id: Optional[str] = None
    title: str
    date: str
    type: str
    org: Optional[str] = None