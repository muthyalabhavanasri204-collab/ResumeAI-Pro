
import { useResume } from "../../context/ResumeContext";

const AchievementsForm = () => {
  const { resume, setResume } = useResume();

  const addAchievement = () => {
    setResume((prev) => ({
      ...prev,
      achievements: [...prev.achievements, { title: "" }],
    }));
  };

  const updateAchievement = (index: number, value: string) => {
    setResume((prev) => ({
      ...prev,
      achievements: prev.achievements.map((item, i) =>
        i === index ? { ...item, title: value } : item
      ),
    }));
  };

  const removeAchievement = (index: number) => {
    setResume((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((_, i) => i !== index),
    }));
  };

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-2xl font-bold text-slate-800">
        Achievements
      </h2>

      {resume.achievements.map((item, index) => (
        <div key={index} className="mb-3 flex gap-3">
          <input
            value={item.title}
            onChange={(e) => updateAchievement(index, e.target.value)}
            placeholder="Enter your achievement"
            className="flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />
          <button
            type="button"
            onClick={() => removeAchievement(index)}
            className="rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 hover:bg-red-100"
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addAchievement}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        + Add Achievement
      </button>
    </section>
  );
};

export default AchievementsForm;
