
from sqlalchemy import Column, Integer, Float, Text, DateTime, ForeignKey
from sqlalchemy.sql import func

from app.database.connection import Base


class ATSHistory(Base):
    __tablename__ = "ats_history"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
        index=True
    )

    overall_score = Column(Float, nullable=False)

    category_scores = Column(Text, nullable=True)

    strengths = Column(Text, nullable=True)

    weaknesses = Column(Text, nullable=True)

    recommendations = Column(Text, nullable=True)

    job_description = Column(Text, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
