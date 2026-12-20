
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Palette,
} from "lucide-react";

import { useResume } from "../../context/ResumeContext";
import TemplateCard from "../../components/TemplateCard";

import ModernBlue from "../../templates/ModernBlue";
import CreativeSidebar from "../../templates/CreativeSidebar";
import Executive from "../../templates/Executive";
import MinimalWhite from "../../templates/MinimalWhite";
import Student from "../../templates/Student";
import Developer from "../../templates/Developer";

const Templates = () => {
  const navigate = useNavigate();
  const { resume, setResume } = useResume();

  const [previewTemplate, setPreviewTemplate] = useState<string | null>(null);

  const templates = [
    {
      id: "modern-blue",
      title: "ATS Professional",
      description:
        "Clean, structured and recruiter-friendly. Great for most job applications.",
      preview: <ModernBlue previewMode />,
      recommended: true,
    },
    {
      id: "developer",
      title: "Software Developer",
      description:
        "Highlight technical skills, projects, GitHub and development experience.",
      preview: <Developer previewMode />,
    },
    {
      id: "minimal-white",
      title: "Minimal White",
      description:
        "Simple, elegant and easy to scan. Ideal for ATS-friendly applications.",
      preview: <MinimalWhite previewMode />,
    },
    {
      id: "student",
      title: "Student / Fresher",
      description:
        "Showcase education, internships, certifications and academic projects.",
      preview: <Student previewMode />,
    },
    {
      id: "executive",
      title: "Executive",
      description:
        "A polished layout for experienced professionals and leadership roles.",
      preview: <Executive previewMode />,
    },
    {
      id: "creative-sidebar",
      title: "Creative Sidebar",
      description:
        "A distinctive layout for design, creative and portfolio-focused roles.",
      preview: <CreativeSidebar previewMode />,
    },
  ];

  const selectedPreview = templates.find(
    (template) => template.id === previewTemplate
  );

  const currentTemplate = templates.find(
    (template) => template.id === resume.selectedTemplate
  );

  const handleUseTemplate = (templateId: string) => {
    setResume({
      ...resume,
      selectedTemplate: templateId,
    });

    setPreviewTemplate(null);
    navigate("/resume-builder");
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-7">
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600">
              <Sparkles size={15} />
              Resume Design Studio
            </div>

            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Choose Your Resume Template
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Select a professional design that highlights your skills,
              education, projects and experience.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/resume-builder")}
            className="flex items-center justify-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <ArrowLeft size={16} />
            Back to Builder
          </button>
        </div>

        {/* Recommendation */}
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-4">
          <div className="rounded-lg bg-indigo-600 p-2 text-white">
            <CheckCircle2 size={19} />
          </div>

          <div>
            <p className="text-sm font-bold text-indigo-900">
              Recommended: ATS Professional
            </p>

            <p className="mt-1 text-xs text-indigo-700">
              A clean and readable format is a good starting point for most
              job applications.
            </p>
          </div>
        </div>

        {/* Current Selection */}
        {currentTemplate && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <div className="flex items-center gap-3">
              <Palette size={19} className="text-indigo-600" />

              <div>
                <p className="text-xs text-slate-500">Currently selected</p>

                <p className="text-sm font-bold text-slate-900">
                  {currentTemplate.title}
                </p>
              </div>
            </div>

            <span className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
              <CheckCircle2 size={14} />
              Active
            </span>
          </div>
        )}

        {/* Template Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
            >
              <TemplateCard
                title={template.title}
                description={template.description}
                preview={template.preview}
                recommended={Boolean(template.recommended)}
                selected={resume.selectedTemplate === template.id}
                onPreview={() => setPreviewTemplate(template.id)}
                onUse={() => handleUseTemplate(template.id)}
              />
            </motion.div>
          ))}
        </div>

        {/* Information */}
        <div className="mt-7 rounded-xl border border-slate-200 bg-white p-4 text-center">
          <p className="text-sm font-medium text-slate-700">
            Your resume information stays saved when you change templates.
          </p>

          <p className="mt-1 text-xs text-slate-400">
            You can preview and switch designs whenever you want.
          </p>
        </div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {selectedPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-5"
            onClick={() => setPreviewTemplate(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-slate-200 p-4">
                <div>
                  <h2 className="font-bold text-slate-900">
                    {selectedPreview.title}
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Preview your selected resume design
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewTemplate(null)}
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                  aria-label="Close preview"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Resume Preview */}
              <div className="overflow-auto bg-slate-100 p-3 sm:p-6">
                <div className="mx-auto w-full max-w-[794px] overflow-hidden bg-white shadow-lg">
                  <div className="origin-top-left scale-[0.65] sm:scale-[0.8] lg:scale-100">
                    <div className="w-[794px]">
                      {selectedPreview.preview}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 p-4">
                <button
                  type="button"
                  onClick={() => setPreviewTemplate(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={() => handleUseTemplate(selectedPreview.id)}
                  className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  <CheckCircle2 size={16} />
                  Use This Template
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Templates;
