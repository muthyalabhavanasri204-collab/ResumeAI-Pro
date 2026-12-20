
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.connection import Base, engine
from app.database.user import User
from app.database.resume import Resume

from app.models.ats_history import ATSHistory
from app.models.ai_improvement_history import AIImprovementHistory
from app.models.feedback import Feedback

from app.api.auth import router as auth_router
from app.api.resume import router as resume_router
from app.api.ai import router as ai_router
from app.api.ats_history import router as ats_history_router
from app.api.feedback import router as feedback_router
from app.api.admin_users import router as admin_users_router


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="ResumeAI Pro API",
    description="Backend API for ResumeAI Pro",
    version="1.4.0"
)


# Frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Register API routes
app.include_router(auth_router)
app.include_router(resume_router)
app.include_router(ai_router)
app.include_router(ats_history_router)
app.include_router(feedback_router)
app.include_router(admin_users_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to ResumeAI Pro API",
        "status": "Running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
