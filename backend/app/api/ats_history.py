
import json

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.ats_history import ATSHistory
from app.api.ai import get_current_user


router = APIRouter(
    prefix="/ats-history",
    tags=["ATS Score History"]
)


def parse_json(value):
    if not value:
        return []

    try:
        return json.loads(value)
    except (json.JSONDecodeError, TypeError):
        return []


@router.get("/")
def get_ats_history(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=20, ge=1, le=100),
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    try:
        user_id = int(current_user)
    except (TypeError, ValueError):
        raise HTTPException(
            status_code=401,
            detail="Invalid user ID"
        )

    records = (
        db.query(ATSHistory)
        .filter(ATSHistory.user_id == user_id)
        .order_by(ATSHistory.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )

    total = (
        db.query(ATSHistory)
        .filter(ATSHistory.user_id == user_id)
        .count()
    )

    return {
        "message": "ATS history retrieved successfully",
        "total": total,
        "history": [
            {
                "id": record.id,
                "overall_score": record.overall_score,
                "category_scores": parse_json(record.category_scores),
                "strengths": parse_json(record.strengths),
                "weaknesses": parse_json(record.weaknesses),
                "recommendations": parse_json(record.recommendations),
                "job_description": record.job_description,
                "created_at": record.created_at
            }
            for record in records
        ]
    }
