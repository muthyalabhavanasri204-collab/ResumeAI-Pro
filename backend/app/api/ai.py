
import json
import re

import httpx

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from jose import JWTError, jwt
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.ai_improvement_history import AIImprovementHistory
from app.config import (
    OPENROUTER_API_KEY,
    OPENROUTER_MODEL,
    OPENROUTER_URL
)

from app.auth.jwt_handler import SECRET_KEY
from app.database.connection import get_db
from app.models.ats_history import ATSHistory


router = APIRouter(prefix="/ai", tags=["AI Resume Assistant"])

security = HTTPBearer()


# -----------------------------
# REQUEST MODELS
# -----------------------------

class ImproveRequest(BaseModel):
    content: str = Field(min_length=10, max_length=10000)
    section: str = Field(min_length=2, max_length=50)
    job_description: str = Field(default="", max_length=10000)


class KeywordMatchRequest(BaseModel):
    resume_content: str = Field(min_length=10, max_length=10000)
    job_description: str = Field(min_length=20, max_length=10000)


class ATSScoreRequest(BaseModel):
    resume_content: str = Field(min_length=10, max_length=10000)
    job_description: str = Field(default="", max_length=10000)


# -----------------------------
# AUTHENTICATION
# -----------------------------

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=["HS256"]
        )

        user_id = payload.get("sub")

        if not user_id:
            raise HTTPException(
                status_code=401,
                detail="Invalid authentication token"
            )

        return user_id

    except JWTError:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )


# -----------------------------
# OPENROUTER HELPER
# -----------------------------

async def call_openrouter(prompt: str, system_message: str):
    if not OPENROUTER_API_KEY:
        raise HTTPException(
            status_code=500,
            detail="OpenRouter API key is not configured"
        )

    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173",
        "X-Title": "ResumeAI Pro"
    }

    payload = {
        "model": OPENROUTER_MODEL,
        "messages": [
            {
                "role": "system",
                "content": system_message
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        "temperature": 0.3
    }

    try:
        async with httpx.AsyncClient(timeout=90.0) as client:
            response = await client.post(
                OPENROUTER_URL,
                headers=headers,
                json=payload
            )

        if response.status_code != 200:
            raise HTTPException(
                status_code=502,
                detail=f"AI provider error: {response.text[:500]}"
            )

        result = response.json()

        content = (
            result.get("choices", [{}])[0]
            .get("message", {})
            .get("content", "")
        )

        if not isinstance(content, str) or not content.strip():
            raise HTTPException(
                status_code=502,
                detail="AI returned an empty response"
            )

        return content.strip()

    except httpx.TimeoutException:
        raise HTTPException(
            status_code=504,
            detail="AI request timed out. Please try again."
        )

    except httpx.RequestError:
        raise HTTPException(
            status_code=503,
            detail="Could not connect to the AI service."
        )


# -----------------------------
# AI RESUME IMPROVEMENT
# -----------------------------

@router.post("/improve")
async def improve_resume(
    data: ImproveRequest,
    current_user: str = Depends(get_current_user)
):
    prompt = f"""
You are an expert resume writer and ATS optimization assistant.

Improve the following resume content.

Resume section: {data.section}

Original content:
{data.content}

Job description:
{data.job_description or "No job description provided."}

Instructions:
1. Rewrite the content professionally.
2. Use strong action verbs.
3. Improve clarity and impact.
4. Include relevant keywords naturally.
5. Never invent experience, skills, achievements, or numbers.
6. Keep the content truthful.
7. Provide 3 practical improvement suggestions.

Return the result using these headings:

IMPROVED CONTENT:
[Your rewritten content]

IMPROVEMENT SUGGESTIONS:
- Suggestion 1
- Suggestion 2
- Suggestion 3
"""

    improved_content = await call_openrouter(
        prompt,
        "You are a professional ATS resume improvement assistant."
    )

    return {
        "message": "Resume content improved successfully",
        "section": data.section,
        "original_content": data.content,
        "improved_content": improved_content
    }


# -----------------------------
# ATS KEYWORD MATCHING
# -----------------------------

@router.post("/keyword-match")
async def keyword_match(
    data: KeywordMatchRequest,
    current_user: str = Depends(get_current_user)
):
    prompt = f"""
You are an expert Applicant Tracking System (ATS) resume analyzer.

Compare the resume with the job description.

RESUME:
{data.resume_content}

JOB DESCRIPTION:
{data.job_description}

Identify:
1. matched_keywords
2. missing_keywords
3. recommended_keywords
4. three to five practical suggestions.

IMPORTANT:
- Only mark keywords as matched when supported by the resume.
- Do not invent qualifications or experience.
- Consider equivalent wording.
- Avoid duplicate keywords.
- Return only valid JSON without Markdown fences.

Use this structure:

{{
    "matched_keywords": ["Python", "React"],
    "missing_keywords": ["FastAPI", "Docker"],
    "recommended_keywords": ["REST APIs", "Git"],
    "suggestions": [
        "Add relevant project experience.",
        "Include job-related technical skills."
    ]
}}
"""

    ai_response = await call_openrouter(
        prompt,
        "You are an accurate ATS keyword matching engine. Return valid JSON only."
    )

    try:
        cleaned_response = re.sub(
            r"^```(?:json)?\s*|\s*```$",
            "",
            ai_response.strip(),
            flags=re.IGNORECASE
        )

        start = cleaned_response.find("{")
        end = cleaned_response.rfind("}")

        if start == -1 or end == -1:
            raise ValueError("JSON object not found")

        parsed = json.loads(cleaned_response[start:end + 1])

        matched = parsed.get("matched_keywords", [])
        missing = parsed.get("missing_keywords", [])
        recommended = parsed.get("recommended_keywords", [])
        suggestions = parsed.get("suggestions", [])

        if not all(
            isinstance(items, list)
            for items in [matched, missing, recommended, suggestions]
        ):
            raise ValueError("Invalid response format")

        def clean_list(items):
            return list(dict.fromkeys(
                item.strip()
                for item in items
                if isinstance(item, str) and item.strip()
            ))

        matched = clean_list(matched)
        missing = clean_list(missing)
        recommended = clean_list(recommended)
        suggestions = clean_list(suggestions)

        total_keywords = len(matched) + len(missing)

        match_percentage = (
            round((len(matched) / total_keywords) * 100)
            if total_keywords > 0
            else 0
        )

        return {
            "message": "ATS keyword analysis completed successfully",
            "match_percentage": match_percentage,
            "matched_count": len(matched),
            "missing_count": len(missing),
            "total_keywords": total_keywords,
            "matched_keywords": matched,
            "missing_keywords": missing,
            "recommended_keywords": recommended,
            "suggestions": suggestions
        }

    except (json.JSONDecodeError, ValueError, TypeError):
        raise HTTPException(
            status_code=502,
            detail="Unable to process the AI keyword analysis. Please try again."
        )


# -----------------------------
# ATS RESUME SCORE ANALYZER
# -----------------------------

@router.post("/ats-score")
async def calculate_ats_score(
    data: ATSScoreRequest,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    prompt = f"""
You are an expert ATS resume evaluator and career coach.

Evaluate the following resume.

RESUME:
{data.resume_content}

JOB DESCRIPTION:
{data.job_description or "No job description provided. Evaluate general ATS readiness."}

Evaluate these five categories:

1. keyword_score: 0 to 100
2. formatting_score: 0 to 100
3. skills_score: 0 to 100
4. experience_score: 0 to 100
5. completeness_score: 0 to 100

Scoring guidance:
- Keywords: relevant role-specific keywords and terminology.
- Formatting: simple ATS-readable text, clear headings and structure.
- Skills: relevant technical and professional skills.
- Experience: clear responsibilities, projects and evidence of impact.
- Completeness: presence of contact details, summary, education and other relevant sections.

Calculate overall_score as the weighted average:
- Keywords: 30%
- Formatting: 20%
- Skills: 20%
- Experience: 15%
- Completeness: 15%

Return:
- overall_score: integer from 0 to 100.
- category_scores: object containing the five category scores.
- strengths: list of three strengths.
- weaknesses: list of three weaknesses.
- recommendations: list of five practical improvements.
- summary: short explanation of the result.

Important:
- Never invent candidate qualifications.
- Do not reward skills that are not supported by the resume.
- If there is no job description, evaluate general ATS readiness.
- Be realistic and consistent.
- Scores must be integers between 0 and 100.
- Return only valid JSON, without Markdown fences.

Use exactly this structure:

{{
    "overall_score": 75,
    "category_scores": {{
        "keyword_score": 80,
        "formatting_score": 75,
        "skills_score": 70,
        "experience_score": 75,
        "completeness_score": 75
    }},
    "strengths": [
        "Clear resume structure",
        "Relevant technical skills",
        "Useful project experience"
    ],
    "weaknesses": [
        "Some important keywords are missing",
        "Experience descriptions need improvement",
        "Summary could be more specific"
    ],
    "recommendations": [
        "Add relevant job description keywords where truthful",
        "Improve project descriptions",
        "Use strong action verbs",
        "Add measurable results when accurate",
        "Keep formatting simple"
    ],
    "summary": "The resume has a good foundation but needs improvements."
}}
"""

    ai_response = await call_openrouter(
        prompt,
        "You are a careful ATS resume scoring engine. Return valid JSON only."
    )

    try:
        cleaned_response = re.sub(
            r"^```(?:json)?\s*|\s*```$",
            "",
            ai_response.strip(),
            flags=re.IGNORECASE
        )

        start = cleaned_response.find("{")
        end = cleaned_response.rfind("}")

        if start == -1 or end == -1:
            raise ValueError("JSON object not found")

        parsed = json.loads(cleaned_response[start:end + 1])

        overall_score = parsed.get("overall_score")
        category_scores = parsed.get("category_scores", {})
        strengths = parsed.get("strengths", [])
        weaknesses = parsed.get("weaknesses", [])
        recommendations = parsed.get("recommendations", [])
        summary = parsed.get("summary", "")

        if (
            not isinstance(overall_score, (int, float))
            or isinstance(overall_score, bool)
            or not 0 <= overall_score <= 100
        ):
            raise ValueError("Invalid overall score")

        score_fields = [
            "keyword_score",
            "formatting_score",
            "skills_score",
            "experience_score",
            "completeness_score"
        ]

        if not isinstance(category_scores, dict):
            raise ValueError("Invalid category scores")

        validated_scores = {}

        for field in score_fields:
            score = category_scores.get(field)

            if (
                not isinstance(score, (int, float))
                or isinstance(score, bool)
                or not 0 <= score <= 100
            ):
                raise ValueError("Invalid category score")

            validated_scores[field] = round(score)

        def clean_list(items):
            if not isinstance(items, list):
                raise ValueError("Invalid list")

            return list(dict.fromkeys(
                item.strip()
                for item in items
                if isinstance(item, str) and item.strip()
            ))

        strengths = clean_list(strengths)
        weaknesses = clean_list(weaknesses)
        recommendations = clean_list(recommendations)

        if not isinstance(summary, str) or not summary.strip():
            raise ValueError("Invalid summary")

        # Save this analysis to the signed-in user's ATS history.
        try:
            user_id = int(current_user)
        except (TypeError, ValueError):
            raise HTTPException(
                status_code=401,
                detail="Invalid user ID in authentication token"
            )

        history_entry = ATSHistory(
            user_id=user_id,
            overall_score=round(overall_score),
            category_scores=json.dumps(validated_scores),
            strengths=json.dumps(strengths),
            weaknesses=json.dumps(weaknesses),
            recommendations=json.dumps(recommendations),
            job_description=data.job_description or None
        )

        try:
            db.add(history_entry)
            db.commit()
            db.refresh(history_entry)
        except SQLAlchemyError:
            db.rollback()
            raise HTTPException(
                status_code=500,
                detail="ATS score was calculated, but saving it to history failed."
            )

        return {
            "message": "ATS resume score calculated and saved successfully",
            "history_id": history_entry.id,
            "created_at": history_entry.created_at,
            "overall_score": round(overall_score),
            "category_scores": validated_scores,
            "strengths": strengths,
            "weaknesses": weaknesses,
            "recommendations": recommendations,
            "summary": summary.strip(),
            "note": "This is an AI-generated estimate, not a guaranteed score from an actual employer ATS."
        }

    except (json.JSONDecodeError, ValueError, TypeError):
        raise HTTPException(
            status_code=502,
            detail="Unable to process the ATS score. Please try again."
        )

class AIImprovementHistoryRequest(BaseModel):
    section: str = Field(..., min_length=2, max_length=100)
    original_content: str = Field(..., min_length=1)
    improved_content: str = Field(..., min_length=1)


@router.post("/improvement-history")
def save_ai_improvement(
    data: AIImprovementHistoryRequest,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    try:
        user_id = int(current_user)
    except (ValueError, TypeError):
        raise HTTPException(status_code=401, detail="Invalid user")

    record = AIImprovementHistory(
        user_id=user_id,
        section=data.section,
        original_content=data.original_content,
        improved_content=data.improved_content
    )

    db.add(record)
    db.commit()
    db.refresh(record)

    return {
        "message": "AI improvement saved successfully",
        "id": record.id,
        "section": record.section,
        "created_at": record.created_at
    }


@router.get("/improvement-history")
def get_ai_improvement_history(
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 20
):
    try:
        user_id = int(current_user)
    except (ValueError, TypeError):
        raise HTTPException(status_code=401, detail="Invalid user")

    limit = min(max(limit, 1), 100)

    records = (
        db.query(AIImprovementHistory)
        .filter(AIImprovementHistory.user_id == user_id)
        .order_by(AIImprovementHistory.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )

    return {
        "total": db.query(AIImprovementHistory)
        .filter(AIImprovementHistory.user_id == user_id)
        .count(),
        "history": [
            {
                "id": record.id,
                "section": record.section,
                "original_content": record.original_content,
                "improved_content": record.improved_content,
                "created_at": record.created_at
            }
            for record in records
        ]
    }
