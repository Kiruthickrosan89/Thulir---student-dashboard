# from pydantic import BaseModel, Field
# from typing import List, Optional
# from datetime import datetime

# class TeamMember(BaseModel):
#     id: str
#     role: str

# class HardwareItem(BaseModel):
#     name: str
#     quantity: int
#     price: float
#     total: float

# class IdeologySchema(BaseModel):
#     title: str
#     email: str
#     domain: str
#     targetUser: str
#     problem: str
#     ideology: str
#     stage: str
#     budget: float
#     timeline: str
    
#     techStack: List[str]
#     hardware: List[HardwareItem] = []

#     ownership: str
#     teamMembers: List[TeamMember] = []

#     support: List[str] = []

#     impact: Optional[str] = None
#     roadmap: Optional[str] = None

#     submitted_at: datetime = Field(default_factory=datetime.now)

from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class TeamMember(BaseModel):
    id: str
    role: str

class HardwareItem(BaseModel):
    name: str
    quantity: int
    price: float
    total: float

class IdeologySchema(BaseModel):
    token_id: Optional[str] = None  # NEW: Store the generated token (e.g., URB1)
    title: str
    email: str
    domain: str
    targetUser: str
    problem: str
    ideology: str
    stage: str
    budget: float
    timeline: str
    
    techStack: List[str]
    hardware: List[HardwareItem] = []

    ownership: str
    teamMembers: List[TeamMember] = []

    support: List[str] = []

    impact: Optional[str] = None
    roadmap: Optional[str] = None

    submitted_at: datetime = Field(default_factory=datetime.now)