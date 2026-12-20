
import { useResume } from "../../context/ResumeContext";
import type { Project } from "../../types/resume";

const ProjectsForm = () => {
  const { resume, setResume } = useResume();

  const addProject = () => {
    const project: Project = {
      title: "",
      technologies: "",
      description: "",
      github: "",
    };

    setResume((prev) => ({
      ...prev,
      projects: [...prev.projects, project],
    }));
  };

  const updateProject = (index: number, field: keyof Project, value: string) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeProject = (index: number) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  return (
    <section className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-2xl font-bold">Projects</h2>

      {resume.projects.map((project, index) => (
        <div key={index} className="mb-5 rounded-xl border p-5">
          <input
            value={project.title}
            onChange={(e) => updateProject(index, "title", e.target.value)}
            placeholder="Project Title"
            className="mb-3 w-full rounded-lg border p-3"
          />

          <input
            value={project.technologies}
            onChange={(e) =>
              updateProject(index, "technologies", e.target.value)
            }
            placeholder="Technologies Used"
            className="mb-3 w-full rounded-lg border p-3"
          />

          <textarea
            value={project.description}
            onChange={(e) =>
              updateProject(index, "description", e.target.value)
            }
            placeholder="Project Description"
            rows={4}
            className="mb-3 w-full rounded-lg border p-3"
          />

          <input
            value={project.github}
            onChange={(e) => updateProject(index, "github", e.target.value)}
            placeholder="GitHub URL"
            className="mb-3 w-full rounded-lg border p-3"
          />

          <button
            type="button"
            onClick={() => removeProject(index)}
            className="rounded-lg bg-red-50 px-4 py-2 text-red-600"
          >
            Remove Project
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addProject}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white"
      >
        + Add Project
      </button>
    </section>
  );
};

export default ProjectsForm;
