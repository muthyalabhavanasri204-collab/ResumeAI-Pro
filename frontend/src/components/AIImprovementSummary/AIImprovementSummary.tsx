
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  FileText,
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  Award,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
} from "lucide-react";
import { useResume } from "../../context/ResumeContext";

const AIImprovementSummary = () => {
  const { resume } = useResume();

  const sections = [
    {
      name: "Professional Summary",
      completed: Boolean(resume.personalInfo.summary?.trim()),
      icon: FileText,
    },
    {
      name: "Education",
      completed: resume.education.some(
        (item) => item.college.trim() || item.degree.trim()
      ),
      icon: GraduationCap,
    },
    {
      name: "Experience",
      completed: resume.experience.some(
        (item) => item.company.trim() || item.description.trim()
      ),
      icon: BriefcaseBusiness,
    },
    {
      name: "Projects",
      completed: resume.projects.some(
        (item) => item.title.trim() || item.description.trim()
      ),
      icon: Code2,
    },
    {
      name: "Skills",
      completed: resume.skills.some((item) => item.name.trim()),
      icon: Sparkles,
    },
    {
      name: "Certifications",
      completed: resume.certifications.some((item) => item.title.trim()),
      icon: Award,
    },
  ];

  const completedCount = sections.filter(
    (section) => section.completed
  ).length;

  const missingSections = sections.filter(
    (section) => !section.completed
  );

  const completionPercentage = Math.round(
    (completedCount / sections.length) * 100
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <Sparkles size={23} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              AI Resume Improvement
            </h2>
            <p className="text-sm text-gray-500">
              Review your resume sections and improve them with AI.
            </p>
          </div>
        </div>

        <Link
          to="/ai-improvement"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Open AI Assistant
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="rounded-xl bg-indigo-50/70 p-5">
          <p className="text-sm font-medium text-gray-600">
            Resume sections ready for AI improvement
          </p>

          <div className="mt-3 flex items-end gap-2">
            <span className="text-4xl font-bold text-indigo-700">
              {completedCount}
            </span>
            <span className="pb-1 text-sm text-gray-500">
              / {sections.length} sections
            </span>
          </div>

          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-indigo-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-gray-500">
            {completionPercentage}% of these sections contain information.
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-800">
            Section checklist
          </h3>

          <div className="mt-3 space-y-3">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <div
                  key={section.name}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2">
                    <Icon size={17} className="text-gray-500" />
                    <span className="text-sm text-gray-700">
                      {section.name}
                    </span>
                  </div>

                  {section.completed ? (
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-green-600"
                    />
                  ) : (
                    <CircleAlert
                      size={18}
                      className="shrink-0 text-amber-500"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {missingSections.length > 0 ? (
        <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4">
          <h3 className="font-semibold text-amber-900">
            Sections that need attention
          </h3>

          <p className="mt-1 text-sm text-amber-800">
            Add information to these sections before improving them with AI.
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {missingSections.map((section) => (
              <span
                key={section.name}
                className="rounded-full border border-amber-200 bg-white px-3 py-1 text-xs font-medium text-amber-800"
              >
                {section.name}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-green-100 bg-green-50 p-4">
          <p className="text-sm font-medium text-green-800">
            All six sections contain information. You can now review and
            improve their content using the AI Assistant.
          </p>
        </div>
      )}
    </motion.section>
  );
};

export default AIImprovementSummary;
