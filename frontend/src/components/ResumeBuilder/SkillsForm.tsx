
import { useResume } from "../../context/ResumeContext";

const SkillsForm = () => {
  const { resume, setResume } = useResume();

  const addSkill = () => {
    setResume((prev) => ({
      ...prev,
      skills: [...prev.skills, { name: "" }],
    }));
  };

  const updateSkill = (index: number, value: string) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.map((item, i) =>
        i === index ? { ...item, name: value } : item
      ),
    }));
  };

  const removeSkill = (index: number) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  return (
    <section className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-2xl font-bold">Skills</h2>

      {resume.skills.map((skill, index) => (
        <div key={index} className="mb-3 flex gap-3">
          <input
            value={skill.name}
            onChange={(e) => updateSkill(index, e.target.value)}
            placeholder="Enter skill"
            className="flex-1 rounded-lg border p-3"
          />

          <button
            type="button"
            onClick={() => removeSkill(index)}
            className="rounded-lg bg-red-50 px-4 py-2 text-red-600"
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addSkill}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white"
      >
        + Add Skill
      </button>
    </section>
  );
};

export default SkillsForm;
