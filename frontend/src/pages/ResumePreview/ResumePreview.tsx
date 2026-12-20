
import type { ComponentType } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Edit3,
  Printer,
  FileText,
  Sparkles,
  Palette,
} from "lucide-react";

import { useResume } from "../../context/ResumeContext";

import ModernBlue from "../../templates/ModernBlue";
import CreativeSidebar from "../../templates/CreativeSidebar";
import Executive from "../../templates/Executive";
import MinimalWhite from "../../templates/MinimalWhite";
import Student from "../../templates/Student";
import Developer from "../../templates/Developer";

const templateComponents: Record<string, ComponentType> = {
  "modern-blue": ModernBlue,
  "creative-sidebar": CreativeSidebar,
  executive: Executive,
  "minimal-white": MinimalWhite,
  student: Student,
  developer: Developer,
};

const templateNames: Record<string, string> = {
  "modern-blue": "ATS Professional",
  "creative-sidebar": "Creative Sidebar",
  executive: "Executive",
  "minimal-white": "Minimal White",
  student: "Student / Fresher",
  developer: "Software Developer",
};

const ResumePreview = () => {
  const navigate = useNavigate();
  const { resume } = useResume();

  const SelectedTemplate =
    templateComponents[resume.selectedTemplate] || ModernBlue;

  const selectedTemplateName =
    templateNames[resume.selectedTemplate] || "ATS Professional";

  const personal = resume.personalInfo;

  const hasResumeData =
    Boolean(
      personal.fullName ||
        personal.email ||
        personal.phone ||
        personal.location ||
        personal.summary ||
        personal.profileImage
    ) ||
    resume.education.length > 0 ||
    resume.experience.length > 0 ||
    resume.projects.length > 0 ||
    resume.skills.length > 0 ||
    resume.certifications.length > 0 ||
    resume.achievements.length > 0 ||
    resume.languages.length > 0;

  const handlePrint = () => {
    if (!hasResumeData) {
      alert("Please add your resume information before downloading.");
      return;
    }

    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 sm:px-8 print:min-h-0 print:bg-white print:p-0">

      {/* Toolbar */}
      <div className="mx-auto mb-6 flex max-w-6xl flex-col justify-between gap-4 sm:flex-row sm:items-center print:hidden">
        <div>
          <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600">
            <Sparkles size={15} />
            ResumeAI Pro
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Resume Preview
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Review your resume before downloading or applying for jobs.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => navigate("/resume-builder")}
            className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <button
            onClick={() => navigate("/resume-builder")}
            className="flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
          >
            <Edit3 size={16} />
            Edit Resume
          </button>

          <button
            onClick={handlePrint}
            disabled={!hasResumeData}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Printer size={16} />
            Download PDF
          </button>
        </div>
      </div>

      {/* Resume Information */}
      <div className="mx-auto max-w-6xl print:max-w-none">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <FileText size={17} className="text-indigo-600" />

            <span className="font-semibold">Selected Template:</span>

            <span className="rounded-md bg-white px-3 py-1 font-medium text-indigo-700 shadow-sm">
              {selectedTemplateName}
            </span>
          </div>

          <button
            onClick={() => navigate("/templates")}
            className="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
          >
            <Palette size={16} />
            Change Template
          </button>
        </div>

        {/* Empty Resume Warning */}
        {!hasResumeData && (
          <div className="mb-5 flex flex-col items-center rounded-xl border border-amber-200 bg-amber-50 p-6 text-center print:hidden">
            <FileText size={32} className="text-amber-600" />

            <h2 className="mt-3 font-bold text-amber-900">
              Your resume is currently empty.
            </h2>

            <p className="mt-1 max-w-md text-sm text-amber-700">
              Add your personal information, education, skills and projects
              to create your professional resume.
            </p>

            <button
              onClick={() => navigate("/resume-builder")}
              className="mt-4 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
            >
              Start Building
            </button>
          </div>
        )}

        {/* Actual Resume */}
        {hasResumeData && (
          <div className="resume-print-area mx-auto w-full max-w-[794px] overflow-x-auto bg-white shadow-xl print:overflow-visible print:shadow-none">
            <SelectedTemplate />
          </div>
        )}
      </div>

      {/* Footer Tip */}
      <p className="mx-auto mt-5 max-w-6xl text-center text-xs text-slate-400 print:hidden">
        Download your resume as an A4 PDF using the print window.
      </p>

      {/* Print Styles */}
      <style>
        {`
          @media print {
            @page {
              size: A4 portrait;
              margin: 5mm;
            }

            html,
            body {
              width: 100% !important;
              margin: 0 !important;
              padding: 0 !important;
              background: white !important;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }

            body * {
              visibility: hidden;
            }

            .resume-print-area,
            .resume-print-area * {
              visibility: visible;
            }

            .resume-print-area {
              position: absolute !important;
              top: 0 !important;
              left: 0 !important;

              /* Compact the resume to help it fit on one A4 page */
              zoom: 0.82 !important;
              width: 121.95% !important;
              max-width: none !important;

              margin: 0 !important;
              padding: 0 !important;
              overflow: visible !important;
              box-shadow: none !important;
              background: white !important;
            }

            .resume-print-area * {
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }

            * {
              box-sizing: border-box;
            }
          }
        `}
      </style>
    </div>
  );
};

export default ResumePreview;
