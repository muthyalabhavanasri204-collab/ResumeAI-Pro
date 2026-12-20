
import { useResume } from "../../context/ResumeContext";
import type { Education } from "../../types/resume";

const EducationForm = () => {
  const { resume, setResume } = useResume();

  const addEducation = () => {
    const newEducation: Education = {
      college: "",
      degree: "",
      field: "",
      startYear: "",
      endYear: "",
      cgpa: "",
    };

    setResume((prev) => ({
      ...prev,
      education: [...prev.education, newEducation],
    }));
  };

  const updateEducation = (
    index: number,
    field: keyof Education,
    value: string
  ) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeEducation = (index: number) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-2xl font-bold text-slate-800">
        Education
      </h2>

      {resume.education.map((education, index) => (
        <div key={index} className="mb-5 rounded-xl border border-slate-200 p-5">
          <div className="grid gap-4 md:grid-cols-2">
            {(
              [
                ["college", "College / University"],
                ["degree", "Degree"],
                ["field", "Specialization"],
                ["startYear", "Start Year"],
                ["endYear", "End Year"],
                ["cgpa", "CGPA / Percentage"],
              ] as [keyof Education, string][]
            ).map(([field, label]) => (
              <div key={field}>
                <label className="mb-1 block text-sm font-semibold text-slate-700">
                  {label}
                </label>
                <input
                  value={education[field]}
                  onChange={(e) =>
                    updateEducation(index, field, e.target.value)
                  }
                  placeholder={label}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => removeEducation(index)}
            className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
          >
            Remove Education
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addEducation}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        + Add Education
      </button>
    </section>
  );
};

export default EducationForm;