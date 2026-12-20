
import { useResume } from "../../context/ResumeContext";

const LanguagesForm = () => {
  const { resume, setResume } = useResume();

  const addLanguage = () => {
    setResume((prev) => ({
      ...prev,
      languages: [...prev.languages, { name: "" }],
    }));
  };

  const updateLanguage = (index: number, value: string) => {
    setResume((prev) => ({
      ...prev,
      languages: prev.languages.map((item, i) =>
        i === index ? { ...item, name: value } : item
      ),
    }));
  };

  const removeLanguage = (index: number) => {
    setResume((prev) => ({
      ...prev,
      languages: prev.languages.filter((_, i) => i !== index),
    }));
  };

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-2xl font-bold text-slate-800">Languages</h2>

      {resume.languages.map((item, index) => (
        <div key={index} className="mb-3 flex gap-3">
          <input
            value={item.name}
            onChange={(e) => updateLanguage(index, e.target.value)}
            placeholder="Enter a language (e.g. English, Telugu)"
            className="flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />
          <button
            type="button"
            onClick={() => removeLanguage(index)}
            className="rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 hover:bg-red-100"
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addLanguage}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        + Add Language
      </button>
    </section>
  );
};

export default LanguagesForm;
