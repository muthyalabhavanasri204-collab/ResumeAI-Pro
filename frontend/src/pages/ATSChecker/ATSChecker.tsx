
import { useRef, useState } from "react";
import type { DragEvent } from "react";

import {
  FileText,
  UploadCloud,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Target,
  ShieldCheck,
  FileCheck2,
  Zap,
  BriefcaseBusiness,
  SearchCheck,
} from "lucide-react";

import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import * as mammoth from "mammoth";
import { recognize } from "tesseract.js";

import { useResume } from "../../context/ResumeContext";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

type Issue = {
  title: string;
  description: string;
  suggestion: string;
  severity: "High" | "Medium" | "Low";
};

type Analysis = {
  score: number;
  issues: Issue[];
  strengths: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
  sectionScore: number;
  keywordScore: number | null;
};

const sectionPatterns = [
  {
    name: "Contact Information",
    pattern: /@|(\+?\d[\d\s().-]{8,}\d)/i,
    important: true,
  },
  {
    name: "Professional Summary",
    pattern: /(?:^|\n)\s*(professional summary|career objective|profile summary|about me|summary|objective)\s*[:\n]/i,
    important: false,
  },
  {
    name: "Education",
    pattern: /(?:^|\n)\s*(education|academic background|qualifications|educational qualifications)\s*[:\n]/i,
    important: true,
  },
  {
    name: "Skills",
    pattern: /(?:^|\n)\s*(technical skills|skills|core competencies|key skills|technical expertise)\s*[:\n]/i,
    important: true,
  },
  {
    name: "Experience",
    pattern: /(?:^|\n)\s*(work experience|professional experience|experience|work history|employment history|internships?)\s*[:\n]/i,
    important: false,
  },
  {
    name: "Projects",
    pattern: /(?:^|\n)\s*(projects|personal projects|academic projects|key projects)\s*[:\n]/i,
    important: false,
  },
  {
    name: "Certifications",
    pattern: /(?:^|\n)\s*(certifications|certificates|licenses|courses)\s*[:\n]/i,
    important: false,
  },
];

const stopWords = new Set([
  "the", "and", "for", "with", "from", "that", "this", "your",
  "you", "are", "will", "have", "has", "our", "their", "they",
  "was", "were", "who", "what", "when", "where", "how", "job",
  "work", "working", "role", "required", "requirements", "candidate",
  "ability", "strong", "good", "using", "use", "all", "any",
  "into", "about", "more", "than", "also", "such", "other",
  "should", "would", "could", "must", "can", "may", "not",
  "responsibilities", "responsibility", "preferred",
  "including", "looking", "seeking", "opportunity", "team",
  "years", "year", "experience", "knowledge", "skills",
]);

const skillPhrases = [
  "machine learning",
  "deep learning",
  "artificial intelligence",
  "natural language processing",
  "computer vision",
  "data analysis",
  "data science",
  "data structures",
  "problem solving",
  "web development",
  "frontend development",
  "backend development",
  "full stack development",
  "software development",
  "object oriented programming",
  "cloud computing",
  "database management",
  "version control",
  "rest api",
  "rest apis",
  "api development",
  "user interface",
  "user experience",
  "project management",
  "communication skills",
  "critical thinking",
  "time management",
  "sql",
  "mysql",
  "postgresql",
  "mongodb",
  "javascript",
  "typescript",
  "react",
  "react.js",
  "node.js",
  "python",
  "java",
  "c++",
  "html",
  "css",
  "tailwind css",
  "git",
  "github",
  "fastapi",
  "flask",
  "django",
  "pandas",
  "numpy",
  "tensorflow",
  "pytorch",
  "scikit-learn",
  "power bi",
  "tableau",
  "excel",
  "aws",
  "azure",
  "docker",
  "kubernetes",
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\w+#.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function containsTerm(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  return new RegExp(
    `(^|[^a-z0-9])${escaped}($|[^a-z0-9])`,
    "i"
  ).test(text);
}

function getJobKeywords(jobDescription: string): string[] {
  const normalized = normalizeText(jobDescription);
  const keywords = new Set<string>();

  skillPhrases.forEach((phrase) => {
    if (containsTerm(normalized, phrase)) {
      keywords.add(phrase);
    }
  });

  const words = normalized.match(/[a-z][a-z0-9+#.-]{2,}/g) || [];

  words.forEach((word) => {
    if (
      !stopWords.has(word) &&
      word.length > 2 &&
      !skillPhrases.includes(word)
    ) {
      keywords.add(word);
    }
  });

  return Array.from(keywords).slice(0, 80);
}

function analyzeResume(
  resumeText: string,
  jobDescription: string
): Analysis {
  const text = normalizeText(resumeText);
  const originalText = resumeText.trim();

  const issues: Issue[] = [];
  const strengths: string[] = [];

  let deductions = 0;

  const addIssue = (
    title: string,
    description: string,
    suggestion: string,
    severity: Issue["severity"],
    deduction: number
  ) => {
    issues.push({ title, description, suggestion, severity });
    deductions += deduction;
  };

  const foundSections = sectionPatterns.filter((section) =>
    section.pattern.test(originalText)
  );

  const missingSections = sectionPatterns.filter(
    (section) => !section.pattern.test(originalText)
  );

  missingSections.forEach((section) => {
    addIssue(
      `Missing ${section.name}`,
      `We could not clearly identify a ${section.name} section in your resume.`,
      `Add a clearly labelled ${section.name} section with relevant information.`,
      section.important ? "High" : "Medium",
      section.important ? 8 : 5
    );
  });

  if (foundSections.length > 0) {
    strengths.push(
      `${foundSections.length} of ${sectionPatterns.length} important resume sections were identified.`
    );
  }

  const sectionScore = Math.round(
    (foundSections.length / sectionPatterns.length) * 100
  );

  const emailFound =
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(
      originalText
    );

  const phoneFound =
    /(?:\+?\d[\d\s().-]{8,}\d)/.test(originalText);

  if (!emailFound) {
    addIssue(
      "Email address missing",
      "A valid email address was not detected.",
      "Add a professional email address near the top of your resume.",
      "High",
      8
    );
  }

  if (!phoneFound) {
    addIssue(
      "Phone number missing",
      "A contact phone number was not detected.",
      "Add your phone number with the appropriate country code.",
      "Medium",
      5
    );
  }

  if (emailFound && phoneFound) {
    strengths.push("Both email address and phone number were detected.");
  }

  const words = originalText.split(/\s+/).filter(Boolean);

  if (words.length < 100) {
    addIssue(
      "Limited resume content",
      `Your resume contains approximately ${words.length} words.`,
      "Add meaningful details about your education, projects, skills and relevant experience.",
      "High",
      10
    );
  } else if (words.length > 1000) {
    addIssue(
      "Resume may be too lengthy",
      `Your resume contains approximately ${words.length} words.`,
      "Remove repetitive information and focus on details relevant to your target role.",
      "Low",
      3
    );
  } else {
    strengths.push("Your resume contains a reasonable amount of text.");
  }

  const bulletCount = (
    originalText.match(/^[\s]*[•●▪◦*-]\s+/gm) || []
  ).length;

  if (bulletCount === 0) {
    addIssue(
      "No bullet points detected",
      "Your resume may be harder to scan because common bullet points were not found.",
      "Use concise bullet points to describe your projects, responsibilities and achievements.",
      "Medium",
      4
    );
  } else {
    strengths.push(`${bulletCount} bullet points were detected.`);
  }

  const weakPhrases = [
    "hardworking",
    "team player",
    "good communication",
    "responsible for",
    "i am",
    "myself",
    "quick learner",
  ];

  const foundWeakPhrases = weakPhrases.filter((phrase) =>
    text.includes(phrase)
  );

  if (foundWeakPhrases.length > 0) {
    addIssue(
      "Generic phrases detected",
      `Some phrases may be too general: ${foundWeakPhrases.join(", ")}.`,
      "Replace generic statements with specific actions, tools, responsibilities and measurable results. Keep every statement truthful.",
      "Medium",
      5
    );
  } else {
    strengths.push("No common generic resume phrases were detected.");
  }

  const actionVerbs = [
    "developed",
    "designed",
    "implemented",
    "created",
    "built",
    "improved",
    "managed",
    "analyzed",
    "automated",
    "led",
    "tested",
    "deployed",
    "organized",
    "delivered",
    "integrated",
    "optimized",
  ];

  const foundActionVerbs = actionVerbs.filter((verb) =>
    containsTerm(text, verb)
  );

  if (foundActionVerbs.length === 0) {
    addIssue(
      "Action verbs could be improved",
      "Strong action verbs were not clearly identified.",
      "Where accurate, use action verbs such as Developed, Designed, Implemented, Tested and Analyzed.",
      "Medium",
      5
    );
  } else {
    strengths.push(
      `Strong action verbs detected: ${foundActionVerbs.slice(0, 5).join(", ")}.`
    );
  }

  const hasNumbers =
    /\b\d+(?:\.\d+)?\s*(%|percent|users|projects|months|years|hours|days|members)?\b/i.test(
      originalText
    );

  if (!hasNumbers) {
    addIssue(
      "No measurable achievements detected",
      "We could not identify clear numbers or measurable results.",
      "Where possible, include accurate figures such as project results, performance improvements or completed tasks.",
      "Low",
      3
    );
  } else {
    strengths.push("Numbers or measurable details were detected.");
  }

  let matchedKeywords: string[] = [];
  let missingKeywords: string[] = [];
  let keywordScore: number | null = null;

  if (jobDescription.trim()) {
    const jobKeywords = getJobKeywords(jobDescription);

    matchedKeywords = jobKeywords.filter((keyword) =>
      containsTerm(text, keyword)
    );

    missingKeywords = jobKeywords.filter(
      (keyword) => !containsTerm(text, keyword)
    );

    if (jobKeywords.length > 0) {
      keywordScore = Math.round(
        (matchedKeywords.length / jobKeywords.length) * 100
      );

      if (keywordScore < 40) {
        addIssue(
          "Low job description keyword match",
          `Only ${keywordScore}% of the identified job keywords were found in your resume.`,
          "Review the missing keywords. Add relevant skills and experience only when they accurately describe your abilities.",
          "High",
          10
        );
      } else if (keywordScore < 70) {
        addIssue(
          "Job keyword match can improve",
          `${keywordScore}% of identified job keywords were found.`,
          "Consider including relevant missing keywords in your skills and project descriptions where appropriate.",
          "Medium",
          5
        );
      } else {
        strengths.push(
          `Good job keyword coverage: ${keywordScore}% of identified keywords matched.`
        );
      }
    } else {
      strengths.push(
        "The job description did not contain enough identifiable keywords for comparison."
      );
    }
  }

  const score = Math.max(0, Math.min(100, 100 - deductions));

  return {
    score,
    issues,
    strengths,
    matchedKeywords,
    missingKeywords,
    sectionScore,
    keywordScore,
  };
}

async function recognizePdfPage(
  page: pdfjsLib.PDFPageProxy
): Promise<string> {
  const viewport = page.getViewport({ scale: 2 });

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Could not create a canvas for PDF OCR.");
  }

  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);

  await page.render({
    canvas,
    canvasContext: context,
    viewport,
  }).promise;

  const result = await recognize(canvas, "eng");

  return result.data.text;
}

async function extractResumeText(file: File): Promise<string> {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (!extension || !["pdf", "docx", "txt"].includes(extension)) {
    throw new Error("Please upload a PDF, DOCX or TXT file.");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("File size must be 5 MB or less.");
  }

  if (file.size === 0) {
    throw new Error("The selected file is empty.");
  }

  if (extension === "txt") {
    return await file.text();
  }

  const buffer = await file.arrayBuffer();

  if (extension === "pdf") {
    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(buffer),
    }).promise;

    const pages: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();

      const extractedText = content.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ")
        .trim();

      if (extractedText.length > 20) {
        pages.push(extractedText);
      } else {
        const ocrText = await recognizePdfPage(page);
        pages.push(ocrText);
      }
    }

    const finalText = pages.join("\n").trim();

    if (!finalText) {
      throw new Error(
        "No readable text was found, even after OCR. Please try a clearer PDF."
      );
    }

    return finalText;
  }

  if (extension === "docx") {
    const result = await mammoth.extractRawText({
      arrayBuffer: buffer,
    });

    return result.value;
  }

  throw new Error("Unsupported file format.");
}

const ATSChecker = () => {
  const { resume } = useResume();

  const builderResumeText = [
    resume.personalInfo.fullName,
    resume.personalInfo.email,
    resume.personalInfo.phone,
    resume.personalInfo.location,
    resume.personalInfo.linkedin,
    resume.personalInfo.github,
    resume.personalInfo.portfolio,

    "PROFESSIONAL SUMMARY",
    resume.personalInfo.summary,

    "EDUCATION",
    ...resume.education.map((item) =>
      `${item.degree} ${item.field}\n${item.college}\n${item.startYear} - ${item.endYear}\nCGPA: ${item.cgpa}`
    ),

    "WORK EXPERIENCE",
    ...resume.experience.map((item) =>
      `${item.role}\n${item.company}\n${item.startDate} - ${item.endDate}\n${item.description}`
    ),

    "PROJECTS",
    ...resume.projects.map((item) =>
      `${item.title}\nTechnologies: ${item.technologies}\n${item.description}\n${item.github}`
    ),

    "SKILLS",
    resume.skills.map((item) => item.name).join(", "),

    "CERTIFICATIONS",
    ...resume.certifications.map((item) =>
      `${item.title} - ${item.issuer} (${item.year})`
    ),

    "ACHIEVEMENTS",
    ...resume.achievements.map((item) => item.title),

    "LANGUAGES",
    resume.languages.map((item) => item.name).join(", "),
  ]
    .filter((item) => typeof item === "string" && item.trim())
    .join("\n");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const handleFile = async (selectedFile: File) => {
    setError("");
    setAnalysis(null);
    setLoading(true);

    try {
      const extractedText = await extractResumeText(selectedFile);

      if (!extractedText.trim()) {
        throw new Error(
          "No readable text found. Please try another file."
        );
      }

      setFile(selectedFile);
      setResumeText(extractedText);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to read this file."
      );

      setFile(null);
      setResumeText("");
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);

    const droppedFile = event.dataTransfer.files?.[0];

    if (droppedFile) {
      void handleFile(droppedFile);
    }
  };

  const runAnalysis = () => {
    if (!resumeText.trim()) {
      setError("Please upload a resume or paste resume text first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = analyzeResume(resumeText, jobDescription);

      const userData =
        localStorage.getItem("user") ||
        sessionStorage.getItem("user");

      let accountKey = "guest";

      if (userData) {
        try {
          const user = JSON.parse(userData);

          if (user.email) {
            accountKey = user.email.toLowerCase();
          }
        } catch {
          accountKey = "guest";
        }
      }

      const savedResult = {
        score: result.score,
        rating:
          result.score >= 80
            ? "Strong resume"
            : result.score >= 60
              ? "Good start"
              : result.score >= 40
                ? "Needs improvement"
                : "Needs major improvements",
        issuesCount: result.issues.length,
        strengthsCount: result.strengths.length,
        keywordScore: result.keywordScore,
        analyzedAt: new Date().toISOString(),
      };

      localStorage.setItem(
        `resumeai_ats_result_${accountKey}`,
        JSON.stringify(savedResult)
      );

      setAnalysis(result);
    } catch {
      setError("Something went wrong during analysis.");
    } finally {
      setLoading(false);
    }
  };

  const resetAnalysis = () => {
    setFile(null);
    setResumeText("");
    setJobDescription("");
    setAnalysis(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const keywordTotal =
    (analysis?.matchedKeywords.length || 0) +
    (analysis?.missingKeywords.length || 0);

  const keywordPercentage =
    keywordTotal > 0
      ? Math.round(
          ((analysis?.matchedKeywords.length || 0) / keywordTotal) * 100
        )
      : 0;

  const scoreRating = analysis
    ? analysis.score >= 80
      ? "Strong resume"
      : analysis.score >= 60
        ? "Good start"
        : analysis.score >= 40
          ? "Needs improvement"
          : "Needs major improvements"
    : "";

  return (
    <main className="ats-page">
      <div className="ats-container">
        <header className="ats-topbar">
          <div className="brand">
            <div className="brand-icon">
              <Sparkles size={23} />
            </div>

            <div>
              <h2 className="brand-name">ResumeAI Pro</h2>
              <p className="brand-subtitle">Smart Resume Intelligence</p>
            </div>
          </div>

          <div className="topbar-status">
            <span className="status-dot" />
            ATS Analyzer
          </div>
        </header>

        <section className="ats-hero">
          <div className="hero-content">
            <div className="hero-label">
              <Sparkles size={14} />
              Resume analysis assistant
            </div>

            <h1>
              Make your resume
              <br />
              stand out from the crowd.
            </h1>

            <p>
              Analyze your resume, discover improvement opportunities
              and compare your skills with your target job description.
              Take the next step in your career with confidence.
            </p>
          </div>
        </section>

        <div className="ats-grid">
          <section className="ats-card">
            <div className="card-heading">
              <div className="heading-icon">
                <FileText size={21} />
              </div>
              <h2>Upload Your Resume</h2>
            </div>

            <p className="card-description">
              Upload your resume or paste its content to begin your analysis.
            </p>

            <button
              type="button"
              className="ats-secondary-button"
              disabled={!builderResumeText.trim()}
              onClick={() => {
                setResumeText(builderResumeText);
                setFile(null);
                setAnalysis(null);
                setError("");

                if (fileInputRef.current) {
                  fileInputRef.current.value = "";
                }
              }}
            >
              <FileCheck2 size={17} />
              Use My Resume Builder Details
            </button>

            <div
              className={`upload-zone ${dragActive ? "drag-active" : ""}`}
              onClick={() => fileInputRef.current?.click()}
              onDragEnter={(event) => {
                event.preventDefault();
                setDragActive(true);
              }}
              onDragOver={(event) => {
                event.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={(event) => {
                event.preventDefault();
                setDragActive(false);
              }}
              onDrop={handleDrop}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
            >
              <div className="upload-icon">
                <UploadCloud size={28} />
              </div>

              <h3>
                {dragActive
                  ? "Drop your resume here"
                  : "Drag and drop your resume"}
              </h3>

              <p>Or click here to browse your computer</p>

              <span className="upload-format">
                PDF · DOCX · TXT · Maximum 5 MB
              </span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              hidden
              onChange={(event) => {
                const selected = event.target.files?.[0];

                if (selected) {
                  void handleFile(selected);
                }

                event.target.value = "";
              }}
            />

            {file && (
              <div className="file-success">
                <FileCheck2 size={23} />

                <div style={{ minWidth: 0, flex: 1 }}>
                  <strong>{file.name}</strong>
                  <span>
                    Resume uploaded and text extracted successfully
                  </span>
                </div>

                <CheckCircle2 size={19} />
              </div>
            )}

            <div className="ats-divider">OR PASTE YOUR RESUME</div>

            <div className="field-group">
              <label className="field-label">Resume Content</label>

              <p className="field-hint">
                Paste your complete resume text below.
              </p>

              <textarea
                className="ats-textarea"
                rows={8}
                value={resumeText}
                onChange={(event) => {
                  setResumeText(event.target.value);
                  setFile(null);
                  setAnalysis(null);
                  setError("");
                }}
                placeholder="Paste your resume content here..."
              />
            </div>

            <div className="field-group">
              <label className="field-label">
                <BriefcaseBusiness
                  size={14}
                  style={{
                    display: "inline",
                    marginRight: 6,
                    verticalAlign: "middle",
                  }}
                />
                Target Job Description
                <span style={{ color: "#969bad", fontWeight: 500 }}>
                  {" "}(Optional)
                </span>
              </label>

              <p className="field-hint">
                Add a job description to compare relevant keywords.
              </p>

              <textarea
                className="ats-textarea job-description"
                rows={5}
                value={jobDescription}
                onChange={(event) => {
                  setJobDescription(event.target.value);
                  setAnalysis(null);
                }}
                placeholder="Paste the job description here..."
              />
            </div>

            {error && (
              <div className="ats-error">
                <AlertTriangle
                  size={16}
                  style={{
                    display: "inline",
                    marginRight: 7,
                    verticalAlign: "middle",
                  }}
                />
                {error}
              </div>
            )}

            <button
              type="button"
              className="ats-primary-button"
              onClick={runAnalysis}
              disabled={loading || !resumeText.trim()}
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  Analyzing your resume...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  Analyze My Resume
                </>
              )}
            </button>

            <button
              type="button"
              className="ats-secondary-button"
              onClick={resetAnalysis}
            >
              <RotateCcw size={15} />
              Clear and Start Again
            </button>
          </section>

          <section className="ats-card">
            <div className="card-heading">
              <div className="heading-icon">
                <Target size={21} />
              </div>
              <h2>ATS Analysis Report</h2>
            </div>

            <p className="card-description">
              Your resume performance and improvement report.
            </p>

            {!analysis ? (
              <div className="report-placeholder">
                <div className="placeholder-icon">
                  <SearchCheck size={42} />
                </div>

                <h3>Your analysis starts here</h3>

                <p>
                  Upload your resume and click Analyze My Resume
                  to see your estimated score, strengths, mistakes
                  and job keyword matching.
                </p>
              </div>
            ) : (
              <div className="report-content">
                <div className="score-panel">
                  <p className="score-caption">
                    Your Estimated ATS Score
                  </p>

                  <div className="score-ring">
                    <svg viewBox="0 0 152 152">
                      <defs>
                        <linearGradient
                          id="scoreGradient"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#5557d7" />
                          <stop offset="100%" stopColor="#a16af0" />
                        </linearGradient>
                      </defs>

                      <circle
                        className="score-ring-bg"
                        cx="76"
                        cy="76"
                        r="65"
                      />

                      <circle
                        className="score-ring-progress"
                        cx="76"
                        cy="76"
                        r="65"
                        strokeDasharray={2 * Math.PI * 65}
                        strokeDashoffset={
                          2 *
                          Math.PI *
                          65 *
                          (1 - analysis.score / 100)
                        }
                      />
                    </svg>

                    <div className="score-ring-center">
                      <span className="score-number">
                        {analysis.score}
                      </span>

                      <span className="score-total">OUT OF 100</span>
                    </div>
                  </div>

                  <span className="score-rating">{scoreRating}</span>

                  <p className="score-note">
                    This is a rule-based estimate, not a guaranteed
                    score from an employer's ATS.
                  </p>
                </div>

                <div className="report-stats">
                  <div className="stat-card">
                    <span className="stat-number">
                      {analysis.strengths.length}
                    </span>
                    <span className="stat-label">Strengths</span>
                  </div>

                  <div className="stat-card">
                    <span className="stat-number">
                      {analysis.issues.length}
                    </span>
                    <span className="stat-label">Issues found</span>
                  </div>

                  <div className="stat-card">
                    <span className="stat-number">
                      {analysis.matchedKeywords.length}
                    </span>
                    <span className="stat-label">Matched words</span>
                  </div>
                </div>

                <div className="report-section">
                  <div className="section-heading">
                    <h3>
                      <Target
                        size={15}
                        style={{
                          display: "inline",
                          marginRight: 6,
                          verticalAlign: "middle",
                          color: "#7771e7",
                        }}
                      />
                      Resume Section Coverage
                    </h3>

                    <span className="section-count">
                      {analysis.sectionScore}%
                    </span>
                  </div>

                  <div className="keyword-progress">
                    <div
                      className="keyword-progress-fill"
                      style={{ width: `${analysis.sectionScore}%` }}
                    />
                  </div>

                  <p className="issue-description">
                    This measures how many expected resume sections
                    were identified in your document.
                  </p>
                </div>

                {analysis.keywordScore !== null && (
                  <div className="report-section">
                    <div className="section-heading">
                      <h3>
                        <Zap
                          size={15}
                          style={{
                            display: "inline",
                            marginRight: 6,
                            verticalAlign: "middle",
                            color: "#7771e7",
                          }}
                        />
                        Job Keyword Coverage
                      </h3>

                      <span className="section-count">
                        {analysis.keywordScore}%
                      </span>
                    </div>

                    <div className="keyword-progress">
                      <div
                        className="keyword-progress-fill"
                        style={{ width: `${analysis.keywordScore}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="report-section">
                  <div className="section-heading">
                    <h3>
                      <ShieldCheck
                        size={15}
                        style={{
                          display: "inline",
                          marginRight: 6,
                          verticalAlign: "middle",
                          color: "#24a475",
                        }}
                      />
                      Your Strengths
                    </h3>

                    <span className="section-count">
                      {analysis.strengths.length} found
                    </span>
                  </div>

                  {analysis.strengths.length > 0 ? (
                    <div className="strength-list">
                      {analysis.strengths.map((item, index) => (
                        <div className="strength-item" key={index}>
                          <CheckCircle2
                            size={16}
                            className="strength-check"
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="issue-description">
                      No specific strengths identified yet.
                    </p>
                  )}
                </div>

                <div className="report-section">
                  <div className="section-heading">
                    <h3>
                      <AlertTriangle
                        size={15}
                        style={{
                          display: "inline",
                          marginRight: 6,
                          verticalAlign: "middle",
                          color: "#d99b32",
                        }}
                      />
                      Mistakes and Improvements
                    </h3>

                    <span className="section-count">
                      {analysis.issues.length} issues
                    </span>
                  </div>

                  {analysis.issues.length > 0 ? (
                    analysis.issues.map((issue, index) => (
                      <div
                        className="issue-card"
                        key={index}
                        style={{ animationDelay: `${index * 70}ms` }}
                      >
                        <div className="issue-top">
                          <h4 className="issue-title">
                            {issue.title}
                          </h4>

                          <span
                            className={`severity severity-${issue.severity.toLowerCase()}`}
                          >
                            {issue.severity}
                          </span>
                        </div>

                        <p className="issue-description">
                          {issue.description}
                        </p>

                        <div className="issue-suggestion">
                          <strong>Suggestion:</strong>{" "}
                          {issue.suggestion}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="strength-item">
                      <CheckCircle2 size={17} />
                      No issues were detected by these checks.
                    </div>
                  )}
                </div>

                {jobDescription.trim() && (
                  <div className="report-section">
                    <div className="section-heading">
                      <h3>
                        <Zap
                          size={15}
                          style={{
                            display: "inline",
                            marginRight: 6,
                            verticalAlign: "middle",
                            color: "#7771e7",
                          }}
                        />
                        Job Description Matching
                      </h3>
                    </div>

                    <div className="keyword-summary">
                      <span>Keyword coverage</span>
                      <span>{keywordPercentage}%</span>
                    </div>

                    <div className="keyword-progress">
                      <div
                        className="keyword-progress-fill"
                        style={{ width: `${keywordPercentage}%` }}
                      />
                    </div>

                    <p className="keyword-group-title">
                      Matched Keywords ({analysis.matchedKeywords.length})
                    </p>

                    <div className="keyword-list">
                      {analysis.matchedKeywords.map((word) => (
                        <span
                          className="keyword keyword-matched"
                          key={word}
                        >
                          ✓ {word}
                        </span>
                      ))}

                      {analysis.matchedKeywords.length === 0 && (
                        <span className="issue-description">
                          No matching keywords found.
                        </span>
                      )}
                    </div>

                    <p className="keyword-group-title">
                      Missing Keywords ({analysis.missingKeywords.length})
                    </p>

                    <div className="keyword-list">
                      {analysis.missingKeywords
                        .slice(0, 40)
                        .map((word) => (
                          <span
                            className="keyword keyword-missing"
                            key={word}
                          >
                            {word}
                          </span>
                        ))}
                    </div>

                    <p className="issue-description">
                      Keyword matching checks for terms and common
                      skill phrases. It does not understand the full
                      meaning of a sentence. Add missing keywords only
                      when they accurately represent your skills.
                    </p>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        <footer className="ats-footer">
          <div>
            <Sparkles
              size={12}
              style={{
                display: "inline",
                marginRight: 5,
                verticalAlign: "middle",
              }}
            />
            ResumeAI Pro · Build a stronger resume. Build a stronger career.
          </div>

          <div>
            ATS analysis is an estimate. Always review suggestions before
            changing your resume.
          </div>
        </footer>
      </div>
    </main>
  );
};

export default ATSChecker;
