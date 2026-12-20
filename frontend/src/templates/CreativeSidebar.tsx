
import { useResume } from "../context/ResumeContext";

interface CreativeSidebarProps {
  previewMode?: boolean;
}

const CreativeSidebar = ({ previewMode = false }: CreativeSidebarProps) => {
  const { resume } = useResume();

  const sample = {
    fullName: "EMMA WILLIAMS",
    email: "emma@email.com",
    phone: "+91 9876543210",
    location: "Hyderabad, India",
    portfolio: "emmaportfolio.com",
    linkedin: "linkedin.com/in/emmawilliams",
    github: "github.com/emmawilliams",
    summary:
      "Creative and detail-oriented frontend developer passionate about designing engaging digital experiences. Skilled in building responsive interfaces and transforming ideas into user-friendly applications.",
  };

  const personal = previewMode
    ? { ...resume.personalInfo, ...sample, profileImage: "" }
    : resume.personalInfo;

  const skills = previewMode
    ? ["UI Design", "React", "JavaScript", "Figma", "HTML", "CSS", "TypeScript", "Responsive Design"]
    : resume.skills.map((skill) => skill.name);

  const projects = previewMode
    ? [
        {
          title: "Creative Portfolio",
          technologies: "React • CSS • JavaScript",
          description: "Designed a personal portfolio website showcasing creative projects, technical skills and professional work.",
          github: "",
        },
        {
          title: "Modern Dashboard",
          technologies: "React • Tailwind CSS",
          description: "Built a clean and responsive dashboard with reusable components and an intuitive user interface.",
          github: "",
        },
      ]
    : resume.projects;

  const experience = previewMode
    ? [
        {
          role: "Frontend Developer",
          company: "Creative Studio",
          startDate: "2024",
          endDate: "Present",
          description: "Designed responsive web interfaces, improved usability and converted design concepts into functional frontend components.",
        },
      ]
    : resume.experience;

  const education = previewMode
    ? [
        {
          degree: "Bachelor of Design",
          college: "Creative Arts University",
          field: "Digital Design",
          startYear: "2020",
          endYear: "2024",
          cgpa: "8.5",
        },
      ]
    : resume.education;

  const certifications = previewMode
    ? [{ title: "Frontend Development", issuer: "Web Academy", year: "2024" }]
    : resume.certifications;

  const achievements = previewMode
    ? [{ title: "Winner of Creative Design Challenge" }]
    : resume.achievements;

  const languages = previewMode
    ? [{ name: "English" }, { name: "Hindi" }]
    : resume.languages;

  return (
    <div className="grid min-h-[1123px] w-[794px] grid-cols-[270px_1fr] bg-white text-slate-800 shadow-xl">

      {/* Sidebar */}
      <aside className="bg-[#172554] p-7 text-white">

        {/* Profile */}
        <div className="text-center">
          {personal.profileImage ? (
            <img
              src={personal.profileImage}
              alt="Profile"
              className="mx-auto h-32 w-32 rounded-2xl border-4 border-cyan-300 object-cover"
            />
          ) : (
            <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-2xl bg-blue-900 text-4xl font-bold text-cyan-300">
              {personal.fullName?.charAt(0) || "Y"}
            </div>
          )}

          <h1 className="mt-5 break-words text-2xl font-extrabold">
            {personal.fullName || "YOUR NAME"}
          </h1>

          <p className="mt-2 text-sm text-cyan-300">
            Creative Professional
          </p>
        </div>

        {/* Contact */}
        <section className="mt-10">
          <h2 className="border-b border-blue-800 pb-2 text-sm font-bold uppercase tracking-widest text-cyan-300">
            Contact
          </h2>
          <div className="mt-4 space-y-3 break-all text-xs leading-5 text-blue-100">
            {personal.email && <p>{personal.email}</p>}
            {personal.phone && <p>{personal.phone}</p>}
            {personal.location && <p>{personal.location}</p>}
            {personal.portfolio && <p>{personal.portfolio}</p>}
            {personal.linkedin && <p>{personal.linkedin}</p>}
            {personal.github && <p>{personal.github}</p>}
          </div>
        </section>

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mt-10">
            <h2 className="border-b border-blue-800 pb-2 text-sm font-bold uppercase tracking-widest text-cyan-300">
              Skills
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="rounded-md bg-blue-900 px-2 py-2 text-xs text-blue-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mt-10">
            <h2 className="border-b border-blue-800 pb-2 text-sm font-bold uppercase tracking-widest text-cyan-300">
              Education
            </h2>
            {education.map((edu, index) => (
              <div key={index} className="mt-4">
                <h3 className="text-sm font-bold">{edu.degree}</h3>
                <p className="mt-1 text-xs text-blue-200">{edu.college}</p>
                <p className="mt-1 text-xs text-blue-300">{edu.field}</p>
                <p className="mt-1 text-xs text-blue-300">
                  {edu.startYear} - {edu.endYear}
                </p>
                {edu.cgpa && (
                  <p className="mt-1 text-xs text-blue-300">CGPA: {edu.cgpa}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <section className="mt-10">
            <h2 className="border-b border-blue-800 pb-2 text-sm font-bold uppercase tracking-widest text-cyan-300">
              Languages
            </h2>
            <div className="mt-4 space-y-2 text-xs text-blue-100">
              {languages.map((language, index) => (
                <p key={index}>{language.name}</p>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* Main Content */}
      <main className="p-9">

        {/* About */}
        {(previewMode || personal.summary) && (
          <section>
            <p className="text-xs font-bold uppercase tracking-[4px] text-cyan-700">
              My Profile
            </p>
            <h2 className="mt-3 text-2xl font-bold">About Me</h2>
            <div className="mt-3 h-1 w-16 rounded bg-cyan-500" />
            <p className="mt-5 text-sm leading-7 text-slate-600">
              {personal.summary}
            </p>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold">Selected Projects</h2>
            <div className="mt-3 h-1 w-16 rounded bg-cyan-500" />
            {projects.map((project, index) => (
              <div key={index} className="mt-6 border-l-2 border-cyan-500 pl-4">
                <h3 className="font-bold">{project.title}</h3>
                <p className="mt-1 text-xs font-semibold text-cyan-700">
                  {project.technologies}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {project.description}
                </p>
                {project.github && (
                  <p className="mt-2 break-all text-xs text-cyan-700">
                    GitHub: {project.github}
                  </p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold">Experience</h2>
            <div className="mt-3 h-1 w-16 rounded bg-cyan-500" />
            {experience.map((exp, index) => (
              <div key={index} className="mt-6 border-l-2 border-cyan-500 pl-4">
                <h3 className="font-bold">{exp.role}</h3>
                <p className="mt-1 text-sm font-semibold text-cyan-700">
                  {exp.company}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {exp.startDate} - {exp.endDate}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {exp.description}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold">Certifications</h2>
            <div className="mt-3 h-1 w-16 rounded bg-cyan-500" />
            {certifications.map((cert, index) => (
              <div key={index} className="mt-5">
                <h3 className="text-sm font-bold">{cert.title}</h3>
                <p className="mt-1 text-xs text-slate-600">
                  {cert.issuer} {cert.year && `• ${cert.year}`}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold">Achievements</h2>
            <div className="mt-3 h-1 w-16 rounded bg-cyan-500" />
            {achievements.map((achievement, index) => (
              <p key={index} className="mt-4 text-sm leading-6 text-slate-600">
                • {achievement.title}
              </p>
            ))}
          </section>
        )}
      </main>
    </div>
  );
};

export default CreativeSidebar;
