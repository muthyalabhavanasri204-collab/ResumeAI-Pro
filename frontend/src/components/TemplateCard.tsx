
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { CheckCircle2, Eye, Sparkles } from "lucide-react";

interface TemplateCardProps {
  title: string;
  description: string;
  preview: ReactNode;
  onUse: () => void;
  onPreview: () => void;
  selected?: boolean;
  recommended?: boolean;
}

const TemplateCard = ({
  title,
  description,
  preview,
  onUse,
  onPreview,
  selected = false,
  recommended = false,
}: TemplateCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`overflow-hidden rounded-xl border bg-white transition ${
        selected
          ? "border-indigo-500 ring-2 ring-indigo-100"
          : "border-slate-200 hover:border-indigo-200"
      }`}
    >
      <div className="relative h-64 overflow-hidden bg-slate-100">
        <div className="absolute inset-0 flex justify-center overflow-hidden">
          <div className="origin-top scale-[0.27]">
            <div className="w-[300px] bg-white shadow-md">
              {preview}
            </div>
          </div>
        </div>

        {recommended && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow">
            <Sparkles size={12} />
            Recommended
          </span>
        )}

        {selected && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
            <CheckCircle2 size={13} />
            Selected
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-base font-bold text-slate-900">{title}</h3>
        <p className="mt-1 min-h-9 text-xs leading-5 text-slate-500">
          {description}
        </p>

        <div className="mt-3 flex gap-2">
          <button
            onClick={onPreview}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-500 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <Eye size={15} />
            Preview
          </button>

          <button
            onClick={onUse}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            {selected ? "Continue" : "Use Template"}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TemplateCard;
