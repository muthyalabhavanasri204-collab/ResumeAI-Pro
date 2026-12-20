
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileText,
  Sparkles,
  LayoutTemplate,
  ArrowRight,
  CheckCircle2,
  CircleUserRound,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  Target,
  Award,
  Trophy,
  Eye,
  ClipboardCheck,
  Rocket,
  TrendingUp,
  ChartNoAxesCombined,
  AlertTriangle,
  Clock,
  History,
  CalendarDays,
} from "lucide-react";

import AIImprovementSummary from "../../components/AIImprovementSummary/AIImprovementSummary";
import { useResume } from "../../context/ResumeContext";

type ATSResult = {
  score: number;
  rating: string;
  issuesCount: number;
  strengthsCount: number;
  keywordScore: number | null;
  analyzedAt: string;
};

type RecentATSActivity = {
  id: number;
  overall_score: number;
  created_at: string;
};

const Dashboard = () => {
  const { resume } = useResume();
  const personalInfo = resume.personalInfo;

  const [atsResult, setAtsResult] = useState<ATSResult | null>(null);
  const [recentActivity, setRecentActivity] = useState<RecentATSActivity[]>([]);
  const [activityLoading, setActivityLoading] = useState(true);

  const storedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  let loggedInUser: {
    id?: number;
    full_name?: string;
    email?: string;
  } | null = null;

  try {
    loggedInUser = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    loggedInUser = null;
  }

  const displayName =
    loggedInUser?.full_name ||
    personalInfo.fullName?.trim() ||
    "there";

  const displayEmail =
    loggedInUser?.email ||
    personalInfo.email?.trim() ||
    "Email not available";

  useEffect(() => {
    const accountKey = loggedInUser?.email?.toLowerCase();

    if (!accountKey) {
      setAtsResult(null);
      return;
    }

    const loadATSResult = () => {
      try {
        const savedResult = localStorage.getItem(
          `resumeai_ats_result_${accountKey}`
        );

        if (!savedResult) {
          setAtsResult(null);
          return;
        }

        const parsedResult = JSON.parse(savedResult) as ATSResult;

        if (
          typeof parsedResult.score === "number" &&
          typeof parsedResult.rating === "string" &&
          typeof parsedResult.analyzedAt === "string"
        ) {
          setAtsResult(parsedResult);
        } else {
          setAtsResult(null);
        }
      } catch {
        setAtsResult(null);
      }
    };

    loadATSResult();
    window.addEventListener("focus", loadATSResult);

    return () => {
      window.removeEventListener("focus", loadATSResult);
    };
  }, [loggedInUser?.email]);

  useEffect(() => {
    const loadRecentActivity = async () => {
      const token =
        localStorage.getItem("access_token") ||
        sessionStorage.getItem("access_token") ||
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

      if (!token) {
        setRecentActivity([]);
        setActivityLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:8000/ats-history/?skip=0&limit=3",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load ATS activity");
        }

        const data = await response.json();

        setRecentActivity(
          Array.isArray(data.history) ? data.history : []
        );
      } catch (error) {
        console.error("Failed to load recent ATS activity:", error);
        setRecentActivity([]);
      } finally {
        setActivityLoading(false);
      }
    };

    loadRecentActivity();
  }, []);

  const formattedAnalysisDate = atsResult
    ? new Date(atsResult.analyzedAt).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "";

  const profileFields = [
    { label: "Full name", value: personalInfo.fullName },
    { label: "Email address", value: personalInfo.email },
    { label: "Phone number", value: personalInfo.phone },
    { label: "Location", value: personalInfo.location },
    { label: "Professional summary", value: personalInfo.summary },
  ];

  const completedProfileFields = profileFields.filter(
    (field) => field.value?.trim()
  ).length;

  const profileCompletion = Math.round(
    (completedProfileFields / profileFields.length) * 100
  );

  const resumeSections = [
    {
      label: "Personal information",
      completed:
        !!personalInfo.fullName?.trim() &&
        !!personalInfo.email?.trim(),
    },
    { label: "Education", completed: resume.education.length > 0 },
    { label: "Skills", completed: resume.skills.length > 0 },
    { label: "Projects", completed: resume.projects.length > 0 },
    { label: "Experience", completed: resume.experience.length > 0 },
    { label: "Certifications", completed: resume.certifications.length > 0 },
  ];

  const completedSections = resumeSections.filter(
    (section) => section.completed
  ).length;

  const resumeCompletion = Math.round(
    (completedSections / resumeSections.length) * 100
  );

  const stats = [
    {
      title: "Education",
      value: resume.education.length,
      icon: GraduationCap,
      color: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
      border: "hover:border-blue-200",
    },
    {
      title: "Experience",
      value: resume.experience.length,
      icon: BriefcaseBusiness,
      color: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
      border: "hover:border-purple-200",
    },
    {
      title: "Projects",
      value: resume.projects.length,
      icon: Code2,
      color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
      border: "hover:border-emerald-200",
    },
    {
      title: "Skills",
      value: resume.skills.length,
      icon: Target,
      color: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
      border: "hover:border-orange-200",
    },
    {
      title: "Certifications",
      value: resume.certifications.length,
      icon: Award,
      color: "bg-pink-50 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400",
      border: "hover:border-pink-200",
    },
    {
      title: "Achievements",
      value: resume.achievements.length,
      icon: Trophy,
      color: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
      border: "hover:border-amber-200",
    },
  ];

  const quickActions = [
    {
      title: "Build Your Resume",
      description: "Create and update your professional resume.",
      icon: FileText,
      link: "/resume-builder",
      color: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    },
    {
      title: "Check ATS Score",
      description: "Analyze your resume for ATS compatibility.",
      icon: Sparkles,
      link: "/ats",
      color: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    },
    {
      title: "Explore Templates",
      description: "Choose a professional resume design.",
      icon: LayoutTemplate,
      link: "/templates",
      color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    },
    {
      title: "Preview Resume",
      description: "Review your resume before downloading.",
      icon: Eye,
      link: "/resume-preview",
      color: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    },
  ];

  const readinessMessage =
    resumeCompletion === 100
      ? "All key sections have information."
      : "Add information to the remaining sections.";

  const scoreColor =
    atsResult && atsResult.score >= 80
      ? "text-emerald-600"
      : atsResult && atsResult.score >= 60
        ? "text-blue-600"
        : "text-orange-600";

  const scoreBarColor =
    atsResult && atsResult.score >= 80
      ? "bg-emerald-500"
      : atsResult && atsResult.score >= 60
        ? "bg-blue-500"
        : "bg-orange-500";

  const formatActivityDate = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const getActivityScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-600 bg-emerald-50";
    if (score >= 60) return "text-blue-600 bg-blue-50";
    return "text-orange-600 bg-orange-50";
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Welcome Header */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
              <Sparkles size={14} />
              Your Resume Workspace
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Welcome back,{" "}
              <span className="text-blue-600">{displayName}!</span>
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-gray-400 sm:text-base">
              Manage your resume, track your progress and prepare for your
              next career opportunity.
            </p>
          </div>

          <Link
            to="/resume-builder"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
          >
            <FileText size={19} />
            Edit Resume
          </Link>
        </motion.section>

        {/* Welcome Banner */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-600 to-violet-600 p-7 text-white shadow-xl shadow-indigo-600/10 sm:p-10"
        >
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 right-1/4 h-60 w-60 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold">
                <Rocket size={15} />
                BUILD YOUR FUTURE
              </div>

              <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                Your next opportunity starts with a great resume.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                Create a professional resume, analyze ATS compatibility
                and improve your content with intelligent suggestions.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/resume-builder"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  Continue Building
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/templates"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Explore Templates
                </Link>
              </div>
            </div>

            <div className="hidden h-40 w-40 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 md:flex">
              <FileText size={85} strokeWidth={1.2} />
            </div>
          </div>
        </motion.section>

        {/* ATS Score Card */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                <ChartNoAxesCombined size={25} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Latest ATS Analysis
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                  Your most recent resume compatibility result.
                </p>
              </div>
            </div>

            <Link
              to="/ats"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-50 px-5 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-500/20"
            >
              {atsResult ? "Analyze Again" : "Check ATS Score"}
              <ArrowRight size={16} />
            </Link>
          </div>

          {atsResult ? (
            <div className="mt-7 grid gap-6 md:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-5 dark:bg-gray-800">
                <p className="text-sm font-semibold text-slate-500 dark:text-gray-400">
                  Estimated ATS Score
                </p>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className={`text-5xl font-extrabold ${scoreColor}`}>
                    {atsResult.score}
                  </span>
                  <span className="text-sm font-medium text-slate-400">
                    / 100
                  </span>
                </div>

                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-gray-700">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${scoreBarColor}`}
                    style={{
                      width: `${Math.min(100, Math.max(0, atsResult.score))}%`,
                    }}
                  />
                </div>

                <p className={`mt-3 text-sm font-bold ${scoreColor}`}>
                  {atsResult.rating}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-500/10">
                  <CheckCircle2 size={21} className="text-emerald-600" />
                  <p className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
                    {atsResult.strengthsCount}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-gray-400">
                    Strengths
                  </p>
                </div>

                <div className="rounded-xl bg-orange-50 p-4 dark:bg-orange-500/10">
                  <AlertTriangle size={21} className="text-orange-600" />
                  <p className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
                    {atsResult.issuesCount}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-gray-400">
                    Issues found
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center rounded-xl bg-blue-50 p-5 dark:bg-blue-500/10">
                <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
                  <Clock size={18} />
                  <span className="text-sm font-bold">Last analyzed</span>
                </div>

                <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-gray-200">
                  {formattedAnalysisDate}
                </p>

                {atsResult.keywordScore !== null && (
                  <p className="mt-3 text-sm text-slate-600 dark:text-gray-300">
                    Job keyword match:{" "}
                    <strong className="text-blue-700 dark:text-blue-400">
                      {atsResult.keywordScore}%
                    </strong>
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center dark:border-gray-700 dark:bg-gray-800">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                <Target size={27} />
              </div>

              <h3 className="mt-4 font-bold text-slate-900 dark:text-white">
                No ATS analysis yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-gray-400">
                Analyze your resume to see your actual ATS score,
                strengths and improvement areas here.
              </p>

              <Link
                to="/ats"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
              >
                Analyze My Resume
                <ArrowRight size={16} />
              </Link>
            </div>
          )}

          <p className="mt-4 text-xs text-slate-400">
            ATS scores are estimates based on ResumeAI Pro's analysis rules
            and are not guaranteed employer ATS results.
          </p>
        </motion.section>

        {/* Recent ATS Activity */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-7"
        >
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                <History size={24} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Recent ATS Activity
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                  Your three most recent resume analyses.
                </p>
              </div>
            </div>

            <Link
              to="/ats-history"
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
            >
              View All History
              <ArrowRight size={16} />
            </Link>
          </div>

          {activityLoading ? (
            <div className="py-8 text-center text-sm text-slate-500 dark:text-gray-400">
              Loading recent activity...
            </div>
          ) : recentActivity.length > 0 ? (
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-100 hover:bg-blue-50/40 dark:border-gray-800 dark:bg-gray-800 dark:hover:bg-gray-700 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm dark:bg-gray-700">
                      <FileText size={21} />
                    </div>

                    <div>
                      <p className="font-semibold text-slate-800 dark:text-white">
                        Resume ATS Analysis
                      </p>

                      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-gray-400">
                        <CalendarDays size={13} />
                        {formatActivityDate(activity.created_at)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span
                      className={`rounded-lg px-3 py-1.5 text-sm font-bold ${getActivityScoreColor(activity.overall_score)}`}
                    >
                      {activity.overall_score} / 100
                    </span>

                    <Link
                      to="/ats-history"
                      className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-7 text-center dark:border-gray-700 dark:bg-gray-800">
              <History size={30} className="mx-auto text-slate-400" />

              <h3 className="mt-3 font-bold text-slate-800 dark:text-white">
                No recent activity
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
                Your completed ATS analyses will appear here.
              </p>

              <Link
                to="/ats"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
              >
                Start ATS Analysis
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </motion.section>

        {/* AI Improvement Summary */}
        <div className="mb-8">
          <AIImprovementSummary />
        </div>

        {/* Progress Cards */}
        <section className="mb-9 grid gap-6 lg:grid-cols-2">

          {/* Resume Completion */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900 sm:p-7"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Resume Completion
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                  Track your resume-building progress.
                </p>
              </div>

              <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <ClipboardCheck size={25} />
              </div>
            </div>

            <div className="flex items-end justify-between">
              <span className="text-4xl font-extrabold text-blue-600">
                {resumeCompletion}%
              </span>

              <span className="text-sm font-medium text-slate-500 dark:text-gray-400">
                {completedSections} of {resumeSections.length} completed
              </span>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-gray-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-700"
                style={{ width: `${resumeCompletion}%` }}
              />
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-gray-400">
              <TrendingUp size={16} className="text-emerald-500" />
              {readinessMessage}
            </div>
          </motion.div>

          {/* Resume Checklist */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900 sm:p-7"
          >
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Resume Checklist
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
              Make sure your important sections are ready.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {resumeSections.map((section) => (
                <div
                  key={section.label}
                  className="flex items-center gap-2.5 text-sm"
                >
                  <CheckCircle2
                    size={18}
                    className={
                      section.completed
                        ? "shrink-0 text-emerald-500"
                        : "shrink-0 text-slate-300"
                    }
                  />

                  <span
                    className={
                      section.completed
                        ? "font-medium text-slate-700 dark:text-gray-200"
                        : "text-slate-400"
                    }
                  >
                    {section.label}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/resume-builder"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:text-blue-800"
            >
              Update your resume
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </section>

        {/* Resume Statistics */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Your Resume Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
              A quick look at the information in your resume.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 ${item.border}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                        {item.title}
                      </p>
                      <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
                        {item.value}
                      </p>
                    </div>

                    <div className={`rounded-2xl p-4 ${item.color}`}>
                      <Icon size={26} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Quick Actions and Profile */}
        <div className="grid gap-7 lg:grid-cols-3">

          {/* Quick Actions and Career Readiness */}
          <section className="lg:col-span-2">
            <div className="mb-5">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Quick Actions
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                Everything you need, just one click away.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {quickActions.map((action, index) => {
                const Icon = action.icon;

                return (
                  <motion.div
                    key={action.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.07 }}
                  >
                    <Link
                      to={action.link}
                      className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-800"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`rounded-xl p-3.5 ${action.color}`}>
                          <Icon size={24} />
                        </div>

                        <div>
                          <h3 className="font-bold text-slate-900 dark:text-white">
                            {action.title}
                          </h3>
                          <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-gray-400">
                            {action.description}
                          </p>
                        </div>
                      </div>

                      <ArrowRight
                        size={19}
                        className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Career Readiness Panel */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-6 shadow-sm dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-gray-900 dark:to-blue-950/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                    <Rocket size={20} />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Career Growth
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">
                    Your career readiness
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    Keep improving your resume to prepare for your next opportunity.
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                  <TrendingUp size={25} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/80 p-4 dark:bg-gray-800/80">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Resume completion
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-blue-600 dark:text-blue-400">
                    {resumeCompletion}%
                  </p>
                </div>

                <div className="rounded-xl bg-white/80 p-4 dark:bg-gray-800/80">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Latest ATS score
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                    {atsResult ? `${atsResult.score}/100` : "Not tested"}
                  </p>
                </div>
              </div>

              <Link
                to="/ai-assistant"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
              >
                Improve My Resume
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </section>

          {/* Profile Progress */}
          <section>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <CircleUserRound size={25} />
                </div>

                <div>
                  <h2 className="font-bold text-slate-900 dark:text-white">
                    Profile Progress
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-gray-400">
                    Complete your profile details.
                  </p>
                </div>
              </div>

              <div className="mb-5 rounded-xl bg-blue-50 p-4 dark:bg-blue-500/10">
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                  Signed-in account
                </p>

                <p className="mt-2 font-bold text-slate-900 dark:text-white">
                  {displayName}
                </p>

                <p className="mt-1 break-all text-sm text-slate-600 dark:text-gray-300">
                  {displayEmail}
                </p>
              </div>

              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-600 dark:text-gray-300">
                  Profile completion
                </span>
                <span className="font-extrabold text-blue-600">
                  {profileCompletion}%
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-gray-700">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-500"
                  style={{ width: `${profileCompletion}%` }}
                />
              </div>

              <div className="mt-6 space-y-4">
                {profileFields.map((field) => (
                  <div
                    key={field.label}
                    className="flex items-center gap-2.5 text-sm"
                  >
                    <CheckCircle2
                      size={17}
                      className={
                        field.value?.trim()
                          ? "shrink-0 text-emerald-500"
                          : "shrink-0 text-slate-300"
                      }
                    />
                    <span className="text-slate-600 dark:text-gray-300">
                      {field.label}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/profile"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-50 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
              >
                Complete Profile
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>
        </div>

        {/* Bottom CTA */}
        <section className="mt-10 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-7 dark:border-blue-900/50 dark:from-blue-950/40 dark:to-indigo-950/40 sm:p-9">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Ready to improve your resume?
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-gray-300">
                Check your ATS compatibility and discover ways to make
                your resume stronger.
              </p>
            </div>

            <Link
              to="/ats"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
            >
              Check ATS Score
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
