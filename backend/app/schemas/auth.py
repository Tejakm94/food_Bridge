from uuid import UUID
from pydantic import BaseModel, EmailStr, Field, ConfigDict
from app.models.user import UserRole
class RegisterIn(BaseModel):
    email: EmailStr
    full_name: str = Field(min_length=2,max_length=160)
    password: str = Field(min_length=12,max_length=128)
    role: UserRole
    organisation_name: str = Field(min_length=2,max_length=200)
    organisation_kind: str
    phone: str = Field(min_length=7,max_length=30)
    address: str = Field(min_length=5,max_length=400)
    district: str = Field(min_length=2,max_length=100)
class LoginIn(BaseModel):
    email: EmailStr
    password: str
class UserOut(BaseModel):
    model_config=ConfigDict(from_attributes=True)
    id: UUID
    email: EmailStr
    full_name: str
    role: UserRole
class TokenOut(BaseModel):
    access_token: str
    token_type: str="bearer"
    user: UserOut
