import asyncio
import logging
import os
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional

import httpx
from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

# MongoDB connection
mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

EXTERNAL_FORM_URL = os.environ.get("EXTERNAL_FORM_URL", "https://example.com/submit")

# Create the main app without a prefix
app = FastAPI(title="NeuroEnglish Landing API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Models
class LeadCreate(BaseModel):
    model_config = ConfigDict(extra="ignore")

    name: str = Field(..., min_length=1, max_length=200)
    english_level: str = Field(..., min_length=1, max_length=100)
    phone: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    source_button: str = Field(..., min_length=1, max_length=200)


class LeadResponse(BaseModel):
    id: str
    name: str
    english_level: str
    phone: str
    email: str
    source_button: str
    created_at: datetime
    external_forwarded: bool
    external_status: Optional[int] = None


@api_router.get("/")
async def root():
    return {"message": "NeuroEnglish API", "status": "ok"}


async def forward_to_external(payload: dict) -> tuple[bool, Optional[int]]:
    """Forward lead payload to external URL. Failure does not break the API."""
    try:
        async with httpx.AsyncClient(timeout=10.0) as http:
            r = await http.post(EXTERNAL_FORM_URL, json=payload)
            return (200 <= r.status_code < 400), r.status_code
    except Exception as exc:
        logger.warning("External forward failed: %s", exc)
        return False, None


@api_router.post("/leads", response_model=LeadResponse)
async def create_lead(payload: LeadCreate):
    lead_id = str(uuid.uuid4())
    created_at = datetime.now(timezone.utc)

    doc = {
        "id": lead_id,
        "name": payload.name.strip(),
        "english_level": payload.english_level.strip(),
        "phone": payload.phone.strip(),
        "email": str(payload.email).strip(),
        "source_button": payload.source_button.strip(),
        "created_at": created_at.isoformat(),
    }

    # Save to MongoDB
    try:
        await db.leads.insert_one(dict(doc))
    except Exception as exc:
        logger.exception("Failed to store lead in MongoDB: %s", exc)
        raise HTTPException(status_code=500, detail="Failed to store lead")

    # Fire-and-await forward to external URL
    external_payload = {
        "name": doc["name"],
        "english_level": doc["english_level"],
        "phone": doc["phone"],
        "email": doc["email"],
        "button": doc["source_button"],
        "source_button": doc["source_button"],
        "lead_id": lead_id,
        "created_at": doc["created_at"],
    }
    forwarded, status_code = await forward_to_external(external_payload)

    # Update DB with forward status (best effort)
    try:
        await db.leads.update_one(
            {"id": lead_id},
            {"$set": {"external_forwarded": forwarded, "external_status": status_code}},
        )
    except Exception:
        pass

    return LeadResponse(
        id=lead_id,
        name=doc["name"],
        english_level=doc["english_level"],
        phone=doc["phone"],
        email=doc["email"],
        source_button=doc["source_button"],
        created_at=created_at,
        external_forwarded=forwarded,
        external_status=status_code,
    )


@api_router.get("/leads/count")
async def leads_count():
    count = await db.leads.count_documents({})
    return {"count": count}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
