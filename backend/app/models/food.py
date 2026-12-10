import enum, uuid
from datetime import datetime
from sqlalchemy import DateTime, Enum, Float, ForeignKey, Integer, String, Text, func, CheckConstraint
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base
class FoodCategory(str, enum.Enum):
    vegetarian="vegetarian"; non_vegetarian="non_vegetarian"; vegan="vegan"; bakery="bakery"; packaged="packaged"
class DonationStatus(str, enum.Enum):
    available="available"; partially_allocated="partially_allocated"; fully_allocated="fully_allocated"; cancelled="cancelled"; expired="expired"
class RequestStatus(str, enum.Enum):
    open="open"; partially_fulfilled="partially_fulfilled"; fulfilled="fulfilled"; cancelled="cancelled"
class DeliveryStatus(str, enum.Enum):
    assigned="assigned"; picked_up="picked_up"; in_transit="in_transit"; delivered="delivered"; failed="failed"; cancelled="cancelled"
class FoodDonation(Base):
    __tablename__="food_donations"
    __table_args__=(CheckConstraint("quantity > 0", name="ck_donation_quantity_positive"),)
    id: Mapped[uuid.UUID]=mapped_column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    donor_org_id: Mapped[uuid.UUID]=mapped_column(UUID(as_uuid=True),ForeignKey("organisations.id"),index=True)
    food_name: Mapped[str]=mapped_column(String(180),nullable=False)
    category: Mapped[FoodCategory]=mapped_column(Enum(FoodCategory,name="food_category"),nullable=False)
    quantity: Mapped[int]=mapped_column(Integer,nullable=False)
    unit: Mapped[str]=mapped_column(String(20),default="meals",nullable=False)
    available_at: Mapped[datetime]=mapped_column(DateTime(timezone=True),nullable=False)
    safe_until: Mapped[datetime]=mapped_column(DateTime(timezone=True),nullable=False)
    pickup_address: Mapped[str]=mapped_column(String(400),nullable=False)
    pickup_latitude: Mapped[float|None]=mapped_column(Float)
    pickup_longitude: Mapped[float|None]=mapped_column(Float)
    photo_object: Mapped[str|None]=mapped_column(String(500))
    allergen_info: Mapped[str|None]=mapped_column(Text)
    notes: Mapped[str|None]=mapped_column(Text)
    status: Mapped[DonationStatus]=mapped_column(Enum(DonationStatus,name="donation_status"),default=DonationStatus.available,index=True)
    created_at: Mapped[datetime]=mapped_column(DateTime(timezone=True),server_default=func.now())
class FoodRequest(Base):
    __tablename__="food_requests"
    __table_args__=(CheckConstraint("required_quantity > 0",name="ck_request_quantity_positive"),)
    id: Mapped[uuid.UUID]=mapped_column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    receiver_org_id: Mapped[uuid.UUID]=mapped_column(UUID(as_uuid=True),ForeignKey("organisations.id"),index=True)
    required_quantity: Mapped[int]=mapped_column(Integer,nullable=False)
    fulfilled_quantity: Mapped[int]=mapped_column(Integer,default=0,nullable=False)
    category_preference: Mapped[str]=mapped_column(String(30),default="any",nullable=False)
    needed_by: Mapped[datetime]=mapped_column(DateTime(timezone=True),nullable=False)
    people_count: Mapped[int]=mapped_column(Integer,nullable=False)
    notes: Mapped[str|None]=mapped_column(Text)
    status: Mapped[RequestStatus]=mapped_column(Enum(RequestStatus,name="request_status"),default=RequestStatus.open,index=True)
    created_at: Mapped[datetime]=mapped_column(DateTime(timezone=True),server_default=func.now())
class Allocation(Base):
    __tablename__="allocations"
    __table_args__=(CheckConstraint("quantity > 0",name="ck_allocation_quantity_positive"),)
    id: Mapped[uuid.UUID]=mapped_column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    donation_id: Mapped[uuid.UUID]=mapped_column(UUID(as_uuid=True),ForeignKey("food_donations.id"),index=True)
    request_id: Mapped[uuid.UUID]=mapped_column(UUID(as_uuid=True),ForeignKey("food_requests.id"),index=True)
    quantity: Mapped[int]=mapped_column(Integer,nullable=False)
    created_by: Mapped[uuid.UUID]=mapped_column(UUID(as_uuid=True),ForeignKey("users.id"))
    created_at: Mapped[datetime]=mapped_column(DateTime(timezone=True),server_default=func.now())
class Delivery(Base):
    __tablename__="deliveries"
    id: Mapped[uuid.UUID]=mapped_column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    allocation_id: Mapped[uuid.UUID]=mapped_column(UUID(as_uuid=True),ForeignKey("allocations.id"),unique=True)
    status: Mapped[DeliveryStatus]=mapped_column(Enum(DeliveryStatus,name="delivery_status"),default=DeliveryStatus.assigned,index=True)
    pickup_confirmed_at: Mapped[datetime|None]=mapped_column(DateTime(timezone=True))
    delivered_at: Mapped[datetime|None]=mapped_column(DateTime(timezone=True))
    receipt_otp_hash: Mapped[str|None]=mapped_column(String(255))
    created_at: Mapped[datetime]=mapped_column(DateTime(timezone=True),server_default=func.now())
class AuditEvent(Base):
    __tablename__="audit_events"
    id: Mapped[uuid.UUID]=mapped_column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    actor_user_id: Mapped[uuid.UUID|None]=mapped_column(UUID(as_uuid=True),ForeignKey("users.id"))
    action: Mapped[str]=mapped_column(String(100),nullable=False)
    entity_type: Mapped[str]=mapped_column(String(80),nullable=False)
    entity_id: Mapped[str]=mapped_column(String(80),nullable=False)
    detail: Mapped[str|None]=mapped_column(Text)
    created_at: Mapped[datetime]=mapped_column(DateTime(timezone=True),server_default=func.now())
