
import { useResume } from "../../context/ResumeContext";
import type { Experience } from "../../types/resume";

const ExperienceForm = () => {
  const { resume, setResume } = useResume();

  const addExperience = () => {
    const newExperience: Experience = {
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      description: "",
    };

    setResume((prev) => ({
      ...prev,
      experience: [...prev.experience, newExperience],
    }));
  };

  const updateExperience = (
    index: number,
    field: keyof Experience,
    value: string
  ) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeExperience = (index: number) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-2xl font-bold text-slate-800">Experience</h2>

      {resume.experience.map((item, index) => (
        <div key={index} className="mb-5 rounded-xl border border-slate-200 p-5">
          <div className="grid gap-4 md:grid-cols-2">
            {(
              [
                ["company", "Company Name"],
                ["role", "Job Role"],
                ["startDate", "Start Date"],
                ["endDate", "End Date"],
              ] as [keyof Experience, string][]
            ).map(([field, label]) => (
              <div key={field}>
                <label className="mb-1 block text-sm font-semibold text-slate-700">
                  {label}
                </label>
                <input
                  value={item[field]}
                  onChange={(e) =>
                    updateExperience(index, field, e.target.value)
                  }
                  placeholder={label}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>
            ))}
          </div>

          <div className="mt-4">
            <label className="mb-1 block text-sm font-semibold text-slate-700">
              Responsibilities / Description
            </label>
            <textarea
              rows={4}
              value={item.description}
              onChange={(e) =>
                updateExperience(index, "description", e.target.value)
              }
              placeholder="Describe your responsibilities and achievements..."
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="button"
            onClick={() => removeExperience(index)}
            className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
          >
            Remove Experience
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addExperience}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        + Add Experience
      </button>
    </section>
  );
};

export default ExperienceForm;
