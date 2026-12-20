# ResumeAI Pro – AI-Powered ATS Resume Builder

ResumeAI Pro is an AI-powered resume-building platform designed to help job seekers create professional, ATS-friendly resumes. It analyzes resumes, identifies improvement areas, provides AI-powered suggestions, and helps users improve their chances of passing Applicant Tracking Systems (ATS).

## 🚀 Key Features

- **AI Resume Builder:** Create and manage professional resumes.
- **ATS Score Checker:** Analyze resumes and receive an ATS compatibility score.
- **AI Resume Assistant:** Get AI-powered suggestions to improve resume content.
- **ATS Keyword Analysis:** Identify missing keywords and improve job relevance.
- **Multiple Resume Templates:** Choose from six professional resume templates.
- **Resume Preview & PDF Download:** Preview and download completed resumes.
- **ATS Score History:** Track previous ATS scores and progress.
- **AI Improvement History:** Review previous AI-generated improvements.
- **User Profile Management:** Manage personal and professional information.
- **Feedback System:** Submit ratings and feedback.
- **Admin Dashboard:** Monitor users and review feedback.
- **Dark Mode:** Switch between light and dark appearance.

## 🛠️ Technology Stack

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Axios

### Backend
- Python
- FastAPI
- SQLAlchemy
- SQLite
- JWT Authentication
- OpenRouter AI API

## 📁 Project Structure

```text
ResumeAI-Pro/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── auth/
│   │   ├── database/
│   │   ├── models/
│   │   └── main.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── templates/
│   └── package.json
│
└── readme.md
```

## 💻 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/muthyalabhavanasri204-collab/ResumeAI-Pro.git
cd ResumeAI-Pro
```

### 2. Backend Setup

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment.

**Windows:**
```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your required environment variables in a `.env` file using the backend configuration as a reference.

Start the backend:

```bash
py -m uvicorn app.main:app --reload
```

Backend URL: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## 🔐 Security

- JWT-based authentication.
- Protected application routes.
- Role-based admin access.
- Environment variables for sensitive configuration.
- Password hashing.

**Important:** Never upload `.env` files, API keys, passwords, or private credentials to GitHub.

## 🎯 Project Objective

The goal of ResumeAI Pro is to simplify resume creation and improvement by combining AI assistance with ATS-focused analysis in one platform.

## 👩‍💻 Developer

**Muthyala Bhavana Sri**

GitHub: [muthyalabhavanasri204-collab](https://github.com/muthyalabhavanasri204-collab)

Project Repository: [ResumeAI Pro](https://github.com/muthyalabhavanasri204-collab/ResumeAI-Pro)

---

⭐ If you find this project useful, consider giving the repository a star!
