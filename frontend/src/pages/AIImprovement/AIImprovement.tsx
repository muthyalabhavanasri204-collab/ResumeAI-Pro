
import { useState } from "react";
import {
  Sparkles,
  WandSparkles,
  Copy,
  RotateCcw,
  FileText,
  BriefcaseBusiness,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  ListChecks,
  Target,
  Zap,
} from "lucide-react";

import { useResume } from "../../context/ResumeContext";

const API_URL = "http://127.0.0.1:8000";

type Section =
  | "Professional Summary"
  | "Experience"
  | "Projects"
  | "Skills"
  | "Education"
  | "Certifications";

type KeywordResponse = {
  message?: string;
  match_percentage: number;
  matched_count: number;
  missing_count: number;
  total_keywords: number;
  matched_keywords: string[];
  missing_keywords: string[];
  recommended_keywords: string[];
  suggestions: string[];
};

type ATSScoreResponse = {
  message?: string;
  overall_score: number;
  category_scores: {
    keyword_score: number;
    formatting_score: number;
    skills_score: number;
    experience_score: number;
    completeness_score: number;
  };
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  summary: string;
  note?: string;
};

const getToken = () =>
  localStorage.getItem("access_token") ||
  localStorage.getItem("token") ||
  sessionStorage.getItem("access_token") ||
  sessionStorage.getItem("token");

const AIImprovement = () => {
  const { resume, setResume } = useResume();

  const [section, setSection] = useState<Section>(
    "Professional Summary"
  );

  const [selectedEntry, setSelectedEntry] = useState(0);

  const [content, setContent] = useState(
    resume.personalInfo.summary || ""
  );

  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState("");

  const [keywordResult, setKeywordResult] =
    useState<KeywordResponse | null>(null);

  const [optimizationResult, setOptimizationResult] = useState("");

  const [loading, setLoading] = useState(false);
  const [keywordLoading, setKeywordLoading] = useState(false);
  const [optimizationLoading, setOptimizationLoading] =
    useState(false);

  const [atsScoreResult, setAtsScoreResult] =
    useState<ATSScoreResponse | null>(null);

  const [atsScoreLoading, setAtsScoreLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [copied, setCopied] = useState(false);

  const getSectionContent = (
    selectedSection: Section,
    index: number
  ) => {
    switch (selectedSection) {
      case "Professional Summary":
        return resume.personalInfo.summary || "";

      case "Experience": {
        const item = resume.experience[index];

        return item
          ? `Company: ${item.company}\nRole: ${item.role}\nDescription: ${item.description}`
          : "";
      }

      case "Projects": {
        const item = resume.projects[index];

        return item
          ? `Project: ${item.title}\nTechnologies: ${item.technologies}\nDescription: ${item.description}`
          : "";
      }

      case "Skills":
        return resume.skills
          .map((skill) => skill.name)
          .join(", ");

      case "Education":
        return resume.education
          .map(
            (item) =>
              `${item.degree} in ${item.field} at ${item.college}, ${item.startYear} - ${item.endYear}`
          )
          .join("\n");

      case "Certifications":
        return resume.certifications
          .map(
            (item) =>
              `${item.title} - ${item.issuer} (${item.year})`
          )
          .join("\n");

      default:
        return "";
    }
  };

  const getResumeContent = () => {
    return `
PERSONAL INFORMATION
Name: ${resume.personalInfo.fullName}
Email: ${resume.personalInfo.email}
Phone: ${resume.personalInfo.phone}
Location: ${resume.personalInfo.location}
LinkedIn: ${resume.personalInfo.linkedin}
GitHub: ${resume.personalInfo.github}
Portfolio: ${resume.personalInfo.portfolio}

PROFESSIONAL SUMMARY
${resume.personalInfo.summary}

EDUCATION
${resume.education
  .map(
    (item) =>
      `${item.degree} in ${item.field} at ${item.college}
      Duration: ${item.startYear} - ${item.endYear}
      CGPA: ${item.cgpa}`
  )
  .join("\n\n")}

EXPERIENCE
${resume.experience
  .map(
    (item) =>
      `${item.role} at ${item.company}
      Duration: ${item.startDate} - ${item.endDate}
      Description: ${item.description}`
  )
  .join("\n\n")}

PROJECTS
${resume.projects
  .map(
    (item) =>
      `${item.title}
      Technologies: ${item.technologies}
      Description: ${item.description}
      GitHub: ${item.github}`
  )
  .join("\n\n")}

SKILLS
${resume.skills.map((item) => item.name).join(", ")}

CERTIFICATIONS
${resume.certifications
  .map(
    (item) => `${item.title} - ${item.issuer} (${item.year})`
  )
  .join("\n")}

ACHIEVEMENTS
${resume.achievements
  .map((item) => item.title)
  .join("\n")}

LANGUAGES
${resume.languages
  .map((item) => item.name)
  .join(", ")}
`;
  };

  const handleSectionChange = (value: Section) => {
    setSection(value);
    setSelectedEntry(0);
    setResult("");
    setError("");
    setSuccess("");
    setContent(getSectionContent(value, 0));
  };

  const handleEntryChange = (value: number) => {
    setSelectedEntry(value);
    setContent(getSectionContent(section, value));
    setResult("");
    setError("");
    setSuccess("");
  };

  // Generate AI improvement for an individual section.
  const improveContent = async () => {
    if (!content.trim()) {
      setError("Please enter or select resume content first.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");
    setResult("");

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in again to use AI improvement.");
      }

      const response = await fetch(`${API_URL}/ai/improve`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          content,
          section,
          job_description: jobDescription,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "AI improvement failed.");
      }

      setResult(
        data.improved_content || data.result || data.message || ""
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // Check ATS keyword matching.
  const checkKeywords = async () => {
    if (!jobDescription.trim()) {
      setError("Please enter a job description first.");
      return;
    }

    const resumeContent = getResumeContent();

    if (!resumeContent.trim()) {
      setError("Please add resume details first.");
      return;
    }

    setKeywordLoading(true);
    setError("");
    setSuccess("");
    setKeywordResult(null);

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in again.");
      }

      const response = await fetch(
        `${API_URL}/ai/keyword-match`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            resume_content: resumeContent,
            job_description: jobDescription,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Keyword matching failed.");
      }

      setKeywordResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Keyword matching failed."
      );
    } finally {
      setKeywordLoading(false);
    }
  };

  // Optimize the complete resume against the job description.
  const optimizeEntireResume = async () => {
    if (!jobDescription.trim()) {
      setError(
        "Please paste a job description before optimizing your resume."
      );
      return;
    }

    const resumeContent = getResumeContent();

    if (!resumeContent.trim()) {
      setError("Your resume is empty. Please add resume details first.");
      return;
    }

    setOptimizationLoading(true);
    setError("");
    setSuccess("");
    setOptimizationResult("");

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in again to continue.");
      }

      const response = await fetch(`${API_URL}/ai/improve`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          content: resumeContent,
          section: "Full Resume",
          job_description: jobDescription,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Resume optimization failed."
        );
      }

      const improved =
        data.improved_content ||
        data.result ||
        data.message ||
        "";

      if (!improved) {
        throw new Error("The AI did not return optimized content.");
      }

      setOptimizationResult(improved);

      setSuccess(
        "Your complete resume optimization preview is ready!"
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Resume optimization failed."
      );
    } finally {
      setOptimizationLoading(false);
    }
  };

  // Analyze the complete resume and return an estimated ATS score.
  const analyzeATSScore = async () => {
    const resumeContent = getResumeContent();

    if (!resumeContent.trim()) {
      setError(
        "Please add resume details before analyzing your ATS score."
      );
      return;
    }

    setAtsScoreLoading(true);
    setError("");
    setSuccess("");
    setAtsScoreResult(null);

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in again to analyze your resume.");
      }

      const response = await fetch(`${API_URL}/ai/ats-score`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          resume_content: resumeContent,
          job_description: jobDescription,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "ATS score analysis failed.");
      }

      setAtsScoreResult(data);
      setSuccess("Your ATS score analysis is ready!");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to analyze your ATS score."
      );
    } finally {
      setAtsScoreLoading(false);
    }
  };

  // Apply improvement and save the actual change to backend history.
  const applyImprovement = async () => {
    if (!result.trim()) return;

    if (section === "Education") {
      setError(
        "Applying improvements directly to Education is not supported yet. You can copy the result."
      );
      return;
    }

    const originalContent = content;
    const improvedContent = result;

    // Apply the improvement to the resume.
    if (section === "Professional Summary") {
      setResume((previous) => ({
        ...previous,
        personalInfo: {
          ...previous.personalInfo,
          summary: improvedContent,
        },
      }));
    } else if (section === "Experience") {
      setResume((previous) => ({
        ...previous,
        experience: previous.experience.map((item, index) =>
          index === selectedEntry
            ? { ...item, description: improvedContent }
            : item
        ),
      }));
    } else if (section === "Projects") {
      setResume((previous) => ({
        ...previous,
        projects: previous.projects.map((item, index) =>
          index === selectedEntry
            ? { ...item, description: improvedContent }
            : item
        ),
      }));
    } else if (section === "Skills") {
      const skills = improvedContent
        .split(/[,;\n]/)
        .map((name) => name.trim())
        .filter(Boolean)
        .map((name) => ({ name }));

      setResume((previous) => ({
        ...previous,
        skills,
      }));
    } else if (section === "Certifications") {
      setResume((previous) => ({
        ...previous,
        certifications: previous.certifications.map((item, index) =>
          index === 0
            ? { ...item, title: improvedContent }
            : item
        ),
      }));
    }

    // Save improvement history in the backend.
    try {
      const token = getToken();

      if (!token) {
        throw new Error("Login token not found.");
      }

      const response = await fetch(
        `${API_URL}/ai/improvement-history`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            section,
            original_content: originalContent,
            improved_content: improvedContent,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to save improvement history."
        );
      }

      setError("");
      setSuccess(
        "Improvement applied successfully and saved to AI Improvement History!"
      );
    } catch (err) {
      setError("");
      setSuccess(
        "Improvement applied to your resume, but history could not be saved. " +
          (err instanceof Error ? err.message : "")
      );
    }
  };

  // Copy content.
  const copyText = async (value: string) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Unable to copy. Please copy the text manually.");
    }
  };

  // Reset the editor.
  const resetContent = () => {
    setContent(getSectionContent(section, selectedEntry));
    setResult("");
    setError("");
    setSuccess("");
  };

  const entryOptions =
    section === "Experience"
      ? resume.experience.map((item, index) => ({
          value: index,
          label: `${item.role || "Experience"} - ${
            item.company || `Entry ${index + 1}`
          }`,
        }))
      : section === "Projects"
        ? resume.projects.map((item, index) => ({
            value: index,
            label: item.title || `Project ${index + 1}`,
          }))
        : [];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl space-y-8">

        {/* Page heading */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-indigo-600">
            <Sparkles size={22} />
            <span className="font-semibold">ResumeAI Pro</span>
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            AI Resume Assistant
          </h1>

          <p className="mt-2 text-slate-600">
            Improve your resume, analyze ATS keywords and optimize
            your complete resume using AI.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
            <WandSparkles className="mb-3 text-indigo-600" size={28} />
            <h2 className="font-bold text-slate-900">
              AI Improvement
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Improve individual resume sections.
            </p>
          </div>

          <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
            <Target className="mb-3 text-indigo-600" size={28} />
            <h2 className="font-bold text-slate-900">
              ATS Keyword Matching
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Identify matched and missing job keywords.
            </p>
          </div>

          <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
            <Zap className="mb-3 text-indigo-600" size={28} />
            <h2 className="font-bold text-slate-900">
              Full Resume Optimization
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Generate a complete AI optimization preview.
            </p>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            <CheckCircle2 size={20} />
            {success}
          </div>
        )}

        {/* Individual improvement */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-slate-900">
            <WandSparkles className="text-indigo-600" />
            Improve Resume Content
          </h2>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Select resume section
          </label>

          <select
            value={section}
            onChange={(event) =>
              handleSectionChange(event.target.value as Section)
            }
            className="mb-4 w-full rounded-xl border border-slate-300 bg-white p-3 outline-none focus:border-indigo-500"
          >
            <option>Professional Summary</option>
            <option>Experience</option>
            <option>Projects</option>
            <option>Skills</option>
            <option>Education</option>
            <option>Certifications</option>
          </select>

          {(section === "Experience" || section === "Projects") && (
            <div className="mb-4">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Select entry
              </label>

              <select
                value={selectedEntry}
                onChange={(event) =>
                  handleEntryChange(Number(event.target.value))
                }
                className="w-full rounded-xl border border-slate-300 bg-white p-3"
              >
                {entryOptions.length === 0 && (
                  <option value={0}>No entries available</option>
                )}

                {entryOptions.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Resume content
          </label>

          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={7}
            placeholder="Enter your resume content..."
            className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-indigo-500"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={improveContent}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? (
                <LoaderCircle className="animate-spin" size={18} />
              ) : (
                <Sparkles size={18} />
              )}
              {loading ? "Improving..." : "Improve with AI"}
            </button>

            <button
              onClick={resetContent}
              className="flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700"
            >
              <RotateCcw size={18} />
              Reset
            </button>
          </div>

          {result && (
            <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/50 p-5">
              <h3 className="mb-3 font-bold text-slate-900">
                AI Improved Content
              </h3>

              <div className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                {result}
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={applyImprovement}
                  className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  <CheckCircle2 size={16} />
                  Apply to Resume
                </button>

                <button
                  onClick={() => copyText(result)}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
                >
                  <Copy size={16} />
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
          )}
        </section>

        {/* ATS keyword matching */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-2 flex items-center gap-2 text-xl font-bold text-slate-900">
            <ListChecks className="text-indigo-600" />
            ATS Keyword Matching
          </h2>

          <p className="mb-5 text-sm text-slate-600">
            Compare your complete resume with a job description.
          </p>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Paste job description
          </label>

          <textarea
            value={jobDescription}
            onChange={(event) => {
              setJobDescription(event.target.value);
              setKeywordResult(null);
              setOptimizationResult("");
            }}
            rows={8}
            placeholder="Paste the job description here..."
            className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-indigo-500"
          />

          <button
            onClick={checkKeywords}
            disabled={keywordLoading}
            className="mt-4 flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white disabled:opacity-60"
          >
            {keywordLoading ? (
              <LoaderCircle className="animate-spin" size={18} />
            ) : (
              <Target size={18} />
            )}
            {keywordLoading ? "Analyzing..." : "Analyze Keywords"}
          </button>

          {keywordResult && (
            <div className="mt-7 space-y-6">
              <div className="rounded-xl bg-indigo-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-600">
                      Estimated keyword match
                    </p>

                    <p className="mt-1 text-4xl font-bold text-indigo-700">
                      {Math.round(keywordResult.match_percentage)}%
                    </p>
                  </div>

                  <div className="text-right text-sm text-slate-600">
                    <p>Matched: {keywordResult.matched_count}</p>
                    <p>Missing: {keywordResult.missing_count}</p>
                    <p>Total: {keywordResult.total_keywords}</p>
                  </div>
                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-indigo-600"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, keywordResult.match_percentage)
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-green-200 p-5">
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-green-700">
                    <CheckCircle2 size={19} />
                    Matched Keywords
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {keywordResult.matched_keywords?.length ? (
                      keywordResult.matched_keywords.map((keyword, index) => (
                        <span
                          key={`${keyword}-${index}`}
                          className="rounded-full bg-green-50 px-3 py-1 text-sm text-green-700"
                        >
                          {keyword}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500">
                        No matched keywords.
                      </p>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-red-200 p-5">
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-red-700">
                    <AlertCircle size={19} />
                    Missing Keywords
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {keywordResult.missing_keywords?.length ? (
                      keywordResult.missing_keywords.map((keyword, index) => (
                        <span
                          key={`${keyword}-${index}`}
                          className="rounded-full bg-red-50 px-3 py-1 text-sm text-red-700"
                        >
                          {keyword}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500">
                        No missing keywords.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-blue-200 p-5">
                <h3 className="mb-3 font-bold text-blue-700">
                  Recommended Keywords
                </h3>

                <div className="flex flex-wrap gap-2">
                  {keywordResult.recommended_keywords?.length ? (
                    keywordResult.recommended_keywords.map((keyword, index) => (
                      <span
                        key={`${keyword}-${index}`}
                        className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700"
                      >
                        {keyword}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">
                      No additional recommendations.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 p-5">
                <h3 className="mb-3 font-bold text-amber-700">
                  AI Suggestions
                </h3>

                {keywordResult.suggestions?.length ? (
                  <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
                    {keywordResult.suggestions.map((suggestion, index) => (
                      <li key={index}>{suggestion}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-500">
                    No suggestions available.
                  </p>
                )}
              </div>
            </div>
          )}
        </section>

        {/* ATS score analyzer */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700">
              <Target size={25} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                ATS Resume Score Analyzer
              </h2>

              <p className="text-sm text-slate-600">
                Get an estimated score and practical feedback on your resume.
              </p>
            </div>
          </div>

          <p className="mb-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            The analyzer checks keywords, formatting, skills, experience and
            resume completeness. If you have pasted a job description above,
            the analysis will consider that role as well. Otherwise, it will
            evaluate general ATS readiness.
          </p>

          <button
            onClick={analyzeATSScore}
            disabled={atsScoreLoading}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {atsScoreLoading ? (
              <LoaderCircle className="animate-spin" size={18} />
            ) : (
              <Target size={18} />
            )}

            {atsScoreLoading ? "Analyzing Resume..." : "Analyze ATS Score"}
          </button>

          {atsScoreResult && (
            <div className="mt-7 space-y-6">
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
                <p className="text-sm font-semibold text-slate-600">
                  Estimated Overall ATS Score
                </p>

                <div className="mt-2 flex flex-wrap items-end gap-2">
                  <span className="text-5xl font-bold text-indigo-700">
                    {atsScoreResult.overall_score}
                  </span>

                  <span className="mb-1 text-lg text-slate-500">
                    / 100
                  </span>
                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, atsScoreResult.overall_score)
                      )}%`,
                    }}
                  />
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-700">
                  {atsScoreResult.summary}
                </p>
              </div>

              <div>
                <h3 className="mb-4 font-bold text-slate-900">
                  Category-wise Scores
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  {(
                    [
                      ["Keywords", atsScoreResult.category_scores.keyword_score],
                      ["Formatting", atsScoreResult.category_scores.formatting_score],
                      ["Skills", atsScoreResult.category_scores.skills_score],
                      ["Experience", atsScoreResult.category_scores.experience_score],
                      ["Completeness", atsScoreResult.category_scores.completeness_score],
                    ] as [string, number][]
                  ).map(([label, score]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-slate-200 p-4"
                    >
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-slate-700">
                          {label}
                        </span>

                        <span className="text-sm font-bold text-indigo-700">
                          {score}/100
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-indigo-500"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.max(0, score)
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-green-200 p-5">
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-green-700">
                    <CheckCircle2 size={19} />
                    Resume Strengths
                  </h3>

                  {atsScoreResult.strengths.length ? (
                    <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
                      {atsScoreResult.strengths.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-500">
                      No strengths returned.
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-red-200 p-5">
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-red-700">
                    <AlertCircle size={19} />
                    Areas to Improve
                  </h3>

                  {atsScoreResult.weaknesses.length ? (
                    <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
                      {atsScoreResult.weaknesses.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-500">
                      No weaknesses returned.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-blue-200 p-5">
                <h3 className="mb-3 font-bold text-blue-700">
                  Recommended Improvements
                </h3>

                {atsScoreResult.recommendations.length ? (
                  <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
                    {atsScoreResult.recommendations.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-500">
                    No recommendations returned.
                  </p>
                )}
              </div>

              {atsScoreResult.note && (
                <p className="text-xs leading-5 text-slate-500">
                  {atsScoreResult.note}
                </p>
              )}
            </div>
          )}
        </section>

        {/* Full resume optimization */}
        <section className="rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700">
              <Zap size={25} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Optimize My Entire Resume
              </h2>

              <p className="text-sm text-slate-600">
                Generate a complete AI-powered resume improvement preview.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            The AI will analyze your summary, education, experience,
            projects, skills, certifications and achievements against
            your target job description.

            <p className="mt-2 font-medium text-slate-700">
              Your original resume will not be overwritten automatically.
              Review the generated content before making changes.
            </p>
          </div>

          <button
            onClick={optimizeEntireResume}
            disabled={optimizationLoading}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {optimizationLoading ? (
              <LoaderCircle className="animate-spin" size={19} />
            ) : (
              <Sparkles size={19} />
            )}

            {optimizationLoading
              ? "Optimizing Your Resume..."
              : "Optimize Entire Resume"}
          </button>

          {optimizationResult && (
            <div className="mt-6 rounded-xl border border-indigo-200 bg-indigo-50/50 p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 font-bold text-slate-900">
                  <CheckCircle2 className="text-green-600" size={20} />
                  Optimized Resume Preview
                </h3>

                <button
                  onClick={() => copyText(optimizationResult)}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
                >
                  <Copy size={16} />
                  {copied ? "Copied!" : "Copy Optimized Resume"}
                </button>
              </div>

              <div className="max-h-[650px] overflow-y-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-700">
                {optimizationResult}
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Review all AI-generated changes before using them.
                Verify that every skill, achievement and qualification
                accurately reflects your actual experience.
              </p>
            </div>
          )}
        </section>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <FileText size={15} />
          <span>
            AI recommendations are suggestions, not a guaranteed ATS score.
          </span>
          <BriefcaseBusiness size={15} />
        </div>
      </div>
    </div>
  );
};

export default AIImprovement;
