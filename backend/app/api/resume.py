
from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from pydantic import BaseModel
from jose import JWTError

from app.database.connection import get_db
from app.database.resume import Resume
from app.database.user import User
from app.auth.jwt_handler import verify_access_token

router = APIRouter(prefix="/resume", tags=["Resume"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/token")


class ResumeRequest(BaseModel):
    resume_data: dict


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    payload = verify_access_token(token)

    if not payload or not payload.get("sub"):
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )

    try:
        user_id = int(payload["sub"])
    except (ValueError, TypeError):
        raise HTTPException(
            status_code=401,
            detail="Invalid user token"
        )

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    return user


@router.post("/")
def save_resume(
    data: ResumeRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume = db.query(Resume).filter(
        Resume.user_id == current_user.id
    ).first()

    if resume:
        resume.resume_data = data.resume_data
    else:
        resume = Resume(
            user_id=current_user.id,
            resume_data=data.resume_data
        )
        db.add(resume)

    db.commit()
    db.refresh(resume)

    return {
        "message": "Resume saved successfully",
        "resume_id": resume.id,
        "resume_data": resume.resume_data
    }


@router.get("/")
def get_resume(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume = db.query(Resume).filter(
        Resume.user_id == current_user.id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found"
        )

    return {
        "resume_id": resume.id,
        "resume_data": resume.resume_data
    }


@router.put("/")
def update_resume(
    data: ResumeRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume = db.query(Resume).filter(
        Resume.user_id == current_user.id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found"
        )

    resume.resume_data = data.resume_data

    db.commit()
    db.refresh(resume)

    return {
        "message": "Resume updated successfully",
        "resume_id": resume.id,
        "resume_data": resume.resume_data
    }
