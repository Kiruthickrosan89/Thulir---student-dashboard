from pydantic import BaseModel

class SkillEntry(BaseModel):
    name: str
    title: str
    org: str = "Manual Portfolio Upload"
    type: str = "Skill"
    progress: int = 100
    fileName: str = "Portfolio_Verification_Doc.pdf"