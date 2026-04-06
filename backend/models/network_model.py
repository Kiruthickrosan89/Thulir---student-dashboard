from pydantic import BaseModel, EmailStr
from typing import Optional, List

class StudentModel(BaseModel):
    email: EmailStr
    name: Optional[str] = None
    phone: Optional[str] = None
    course: Optional[str] = None
    year: Optional[str] = None

class BookingModel(BaseModel):
    mentorId: str
    mentorName: str
    email: EmailStr
    message: Optional[str] = None

class ItemModel(BaseModel):
    title: str
    type: Optional[str] = None
    venue: Optional[str] = None
    date: Optional[str] = None
    time: Optional[str] = None
    capacity: Optional[int] = None
    registered: Optional[int] = 0
    description: Optional[str] = None
    agenda: Optional[List[str]] = []
    tags: Optional[List[str]] = []

class MentorModel(BaseModel):
    name: str
    email: EmailStr
    role: Optional[str] = None
    org: Optional[str] = None
    expertise: Optional[List[str]] = []
    description: Optional[str] = None
    location: Optional[str] = None