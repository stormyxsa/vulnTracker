from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List

# ---- Auth / Users ----
class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)

class UserOut(BaseModel):
    id: int
    email: EmailStr
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

# ---- Projects ----
class ProjectBase(BaseModel):
    name: str
    description: Optional[str] = ""

class ProjectCreate(ProjectBase):
    pass

class ProjectOut(ProjectBase):
    id: int
    owner_id: int
    class Config:
        from_attributes = True

# ---- Findings ----
class FindingBase(BaseModel):
    title: str
    severity: str
    status: str = "Open"
    description: Optional[str] = ""

class FindingCreate(FindingBase):
    pass

class FindingOut(FindingBase):
    id: int
    project_id: int
    class Config:
        from_attributes = True
