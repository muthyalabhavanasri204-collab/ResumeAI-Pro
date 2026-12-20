
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.database.user import User
from app.api.ai import get_current_user


router = APIRouter(
    prefix="/admin/users",
    tags=["Admin User Management"]
)


def verify_admin(current_user: str, db: Session):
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

    return admin


# View all registered users
@router.get("/")
def get_all_users(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=100, ge=1, le=100),
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    verify_admin(current_user, db)

    total = db.query(User).count()

    users = (
        db.query(User)
        .order_by(User.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )

    return {
        "message": "Users retrieved successfully",
        "total": total,
        "users": [
            {
                "id": user.id,
                "full_name": user.full_name,
                "email": user.email,
                "role": user.role,
                "is_active": user.is_active,
                "created_at": user.created_at
            }
            for user in users
        ]
    }


# Activate or deactivate a user
@router.patch("/{user_id}/status")
def update_user_status(
    user_id: int,
    is_active: bool,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    admin = verify_admin(current_user, db)

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.id == admin.id:
        raise HTTPException(
            status_code=400,
            detail="You cannot deactivate your own account"
        )

    if user.role == "admin":
        raise HTTPException(
            status_code=403,
            detail="You cannot change another admin account"
        )

    user.is_active = is_active
    db.commit()
    db.refresh(user)

    return {
        "message": (
            "User activated successfully"
            if is_active
            else "User deactivated successfully"
        ),
        "user_id": user.id,
        "is_active": user.is_active
    }
