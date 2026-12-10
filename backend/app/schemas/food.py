from datetime import datetime
from uuid import UUID
from pydantic import BaseModel, Field, ConfigDict
from app.models.food import FoodCategory
class DonationCreate(BaseModel):
    food_name: str = Field(min_length=2,max_length=180)
    category: FoodCategory
    quantity: int = Field(gt=0,le=100000)
    unit: str = Field(default="meals",max_length=20)
    available_at: datetime
    safe_until: datetime
    pickup_address: str = Field(min_length=5,max_length=400)
    pickup_latitude: float|None=Field(default=None,ge=-90,le=90)
    pickup_longitude: float|None=Field(default=None,ge=-180,le=180)
    allergen_info: str|None=Field(default=None,max_length=2000)
    notes: str|None=Field(default=None,max_length=3000)
class DonationOut(BaseModel):
    model_config=ConfigDict(from_attributes=True)
    id: UUID
    donor_org_id: UUID
    food_name: str
    category: FoodCategory
    quantity: int
    unit: str
    available_at: datetime
    safe_until: datetime
    pickup_address: str
    status: str
class RequestCreate(BaseModel):
    required_quantity: int = Field(gt=0,le=100000)
    category_preference: str = Field(default="any",max_length=30)
    needed_by: datetime
    people_count: int = Field(gt=0,le=100000)
    notes: str|None=Field(default=None,max_length=3000)
class RequestOut(BaseModel):
    model_config=ConfigDict(from_attributes=True)
    id: UUID
    receiver_org_id: UUID
    required_quantity: int
    fulfilled_quantity: int
    category_preference: str
    needed_by: datetime
    people_count: int
    status: str
class AllocateIn(BaseModel):
    donation_id: UUID
    request_id: UUID
    quantity: int = Field(gt=0,le=100000)
