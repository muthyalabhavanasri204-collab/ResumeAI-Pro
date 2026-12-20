
from pydantic import BaseModel, Field
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import func

from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType

from app.database.connection import get_db
from app.database.user import User
from app.models.feedback import Feedback
from app.api.ai import get_current_user

from app.config import (
    MAIL_USERNAME,
    MAIL_PASSWORD,
    MAIL_FROM,
    MAIL_PORT,
    MAIL_SERVER,
    MAIL_STARTTLS,
    MAIL_SSL_TLS,
    MAIL_USE_CREDENTIALS,
    MAIL_VALIDATE_CERTS,
    ADMIN_EMAIL
)


router = APIRouter(
    prefix="/feedback",
    tags=["Feedback"]
)


# Gmail SMTP configuration
mail_config = ConnectionConfig(
    MAIL_USERNAME=MAIL_USERNAME,
    MAIL_PASSWORD=MAIL_PASSWORD,
    MAIL_FROM=MAIL_FROM,
    MAIL_PORT=MAIL_PORT,
    MAIL_SERVER=MAIL_SERVER,
    MAIL_STARTTLS=MAIL_STARTTLS,
    MAIL_SSL_TLS=MAIL_SSL_TLS,
    USE_CREDENTIALS=MAIL_USE_CREDENTIALS,
    VALIDATE_CERTS=MAIL_VALIDATE_CERTS
)


class FeedbackCreate(BaseModel):
    rating: int = Field(ge=1, le=5)
    category: str = Field(min_length=1, max_length=100)
    message: str = Field(min_length=1, max_length=1000)


async def send_admin_notification(feedback, user):
    if not all([MAIL_USERNAME, MAIL_PASSWORD, MAIL_FROM, ADMIN_EMAIL]):
        raise ValueError("Email configuration is incomplete")

    email_message = MessageSchema(
        subject="New Feedback Received - ResumeAI Pro",
        recipients=[ADMIN_EMAIL],
        body=f"""
Hello Admin,

A new feedback submission has been received in ResumeAI Pro.

User Name: {user.full_name}
User Email: {user.email}

Rating: {feedback.rating}/5
Category: {feedback.category}

Feedback Message:
{feedback.message}

Feedback ID: {feedback.id}

Please log in to your Admin Dashboard to view the feedback.

Regards,
ResumeAI Pro
""",
        subtype=MessageType.plain
    )

    fast_mail = FastMail(mail_config)
    await fast_mail.send_message(email_message)


@router.post("/")
async def submit_feedback(
    data: FeedbackCreate,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    try:
        user_id = int(current_user)
    except (TypeError, ValueError):
        raise HTTPException(status_code=401, detail="Invalid user ID")

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    if not data.category.strip() or not data.message.strip():
        raise HTTPException(
            status_code=400,
            detail="Category and message are required"
        )

    feedback = Feedback(
        user_id=user_id,
        rating=data.rating,
        category=data.category.strip(),
        message=data.message.strip()
    )

    db.add(feedback)
    db.commit()
    db.refresh(feedback)

    email_status = "sent"

    try:
        await send_admin_notification(feedback, user)
    except Exception as error:
        print(f"Admin email notification failed: {error}")
        email_status = "failed"

    return {
        "message": "Feedback submitted successfully",
        "feedback_id": feedback.id,
        "email_notification": email_status
    }


@router.get("/admin")
def get_all_feedback(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=100, ge=1, le=100),
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    try:
        user_id = int(current_user)
    except (TypeError, ValueError):
        raise HTTPException(status_code=401, detail="Invalid user ID")

    admin = db.query(User).filter(User.id == user_id).first()

    if not admin or admin.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Admin access required"
        )

    total = db.query(Feedback).count()

    average_rating = (
        db.query(func.avg(Feedback.rating)).scalar() or 0
    )

    records = (
        db.query(Feedback, User)
        .join(User, Feedback.user_id == User.id)
        .order_by(Feedback.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )

    return {
        "message": "Feedback retrieved successfully",
        "total": total,
        "average_rating": round(float(average_rating), 2),
        "feedback": [
            {
                "id": record.id,
                "user_id": record.user_id,
                "full_name": user.full_name,
                "email": user.email,
                "rating": record.rating,
                "category": record.category,
                "message": record.message,
                "created_at": record.created_at
            }
            for record, user in records
        ]
    }
