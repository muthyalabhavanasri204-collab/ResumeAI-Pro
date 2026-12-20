
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  FileText,
  Palette,
  Sparkles,
} from "lucide-react";

import { useResume } from "../../context/ResumeContext";

import PersonalInfoForm from "../../components/ResumeBuilder/PersonalInfoForm";
import EducationForm from "../../components/ResumeBuilder/EducationForm";
import ExperienceForm from "../../components/ResumeBuilder/ExperienceForm";
import ProjectsForm from "../../components/ResumeBuilder/ProjectsForm";
import SkillsForm from "../../components/ResumeBuilder/SkillsForm";
import CertificationsForm from "../../components/ResumeBuilder/CertificationsForm";
import AchievementsForm from "../../components/ResumeBuilder/AchievementsForm";
import LanguagesForm from "../../components/ResumeBuilder/LanguagesForm";

import ResumePreview from "../../components/ResumePreview";

const ResumeBuilder = () => {
  const navigate = useNavigate();
  const { resume } = useResume();

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-8">

      {/* Header */}
      <div className="mx-auto mb-8 max-w-7xl">

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600">
              <Sparkles size={16} />
              ResumeAI Pro
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              Resume Builder
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Create, customize and preview your professional resume.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <button
              type="button"
              onClick={() => navigate("/templates")}
              className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Palette size={17} />
              Choose Template
            </button>

            <button
              type="button"
              onClick={() => navigate("/resume-preview")}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-700"
            >
              <Eye size={17} />
              Preview & Download PDF
            </button>

          </div>
        </div>
      </div>

      {/* Builder Content */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-2">

        {/* Resume Forms */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">

            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <FileText size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Your Information
              </h2>

              <p className="text-sm text-slate-500">
                Enter your details to build your resume.
              </p>
            </div>

          </div>

          <div className="space-y-8">

            {/* 1. Personal Information */}
            <PersonalInfoForm />

            {/* 2. Education */}
            <EducationForm />

            {/* 3. Work Experience */}
            <ExperienceForm />

            {/* 4. Projects */}
            <ProjectsForm />

            {/* 5. Skills */}
            <SkillsForm />

            {/* 6. Certifications */}
            <CertificationsForm />

            {/* 7. Achievements */}
            <AchievementsForm />

            {/* 8. Languages */}
            <LanguagesForm />

          </div>
        </div>

        {/* Live Preview */}
        <div className="lg:sticky lg:top-6">

          <div className="mb-4 flex items-center justify-between">

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Live Preview
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your selected resume template.
              </p>
            </div>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              Live
            </span>

          </div>

          <div className="max-h-[850px] overflow-auto rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
            <ResumePreview />
          </div>

          <button
            type="button"
            onClick={() => navigate("/resume-preview")}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white shadow hover:bg-indigo-700"
          >
            <Eye size={18} />
            Open Full Preview & Download PDF
          </button>

          <p className="mt-3 text-center text-xs text-slate-400">
            Template: {resume.selectedTemplate || "modern-blue"}
          </p>

        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
