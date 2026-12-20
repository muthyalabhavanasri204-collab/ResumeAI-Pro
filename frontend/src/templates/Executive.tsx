
import { useResume } from "../context/ResumeContext";

interface Props {
  previewMode?: boolean;
}

const Executive = ({ previewMode = false }: Props) => {
  const { resume } = useResume();

  const sample = {
    fullName: "MICHAEL ANDERSON",
    email: "michael@email.com",
    phone: "+91 9876543210",
    location: "Hyderabad, India",
    linkedin: "linkedin.com/in/michael",
    github: "github.com/michael",
    portfolio: "michaelportfolio.com",
    summary:
      "Results-driven technology professional with experience in software development, project coordination and delivering scalable digital solutions. Strong communication, leadership and problem-solving abilities.",
    profileImage: "",
  };

  const personal = previewMode
    ? { ...resume.personalInfo, ...sample }
    : resume.personalInfo;

  const experience = previewMode
    ? [
        {
          role: "Senior Software Engineer",
          company: "Global Technologies",
          startDate: "2022",
          endDate: "Present",
          description:
            "Led development of scalable web applications, collaborated with cross-functional teams and improved application performance through optimized solutions.",
        },
        {
          role: "Software Engineer",
          company: "Digital Solutions",
          startDate: "2019",
          endDate: "2022",
          description:
            "Developed web application features, integrated APIs and contributed to software testing and delivery.",
        },
      ]
    : resume.experience;

  const education = previewMode
    ? [
        {
          degree: "Master of Computer Applications",
          college: "National Institute of Technology",
          field: "Computer Applications",
          startYear: "2017",
          endYear: "2019",
          cgpa: "8.8",
        },
      ]
    : resume.education;

  const skills = previewMode
    ? [
        "Strategic Planning",
        "Project Management",
        "Leadership",
        "React",
        "Python",
        "Cloud Technologies",
        "Communication",
        "Problem Solving",
      ]
    : resume.skills.map((skill) => skill.name);

  const projects = previewMode
    ? [
        {
          title: "Enterprise Management Platform",
          technologies: "React • Node.js • Cloud",
          description:
            "Designed and delivered a centralized enterprise platform to improve business workflows and operational efficiency.",
          github: "",
        },
      ]
    : resume.projects;

  const certifications = previewMode
    ? [
        {
          title: "Professional Technology Certification",
          issuer: "Technology Academy",
          year: "2024",
        },
      ]
    : resume.certifications;

  const achievements = previewMode
    ? [{ title: "Recognized for outstanding project leadership." }]
    : resume.achievements;

  const languages = previewMode
    ? [{ name: "English" }, { name: "Hindi" }]
    : resume.languages;

  return (
    <div className="min-h-[1123px] w-[794px] bg-white px-12 py-11 text-slate-800 shadow-xl">

      {/* Header */}
      <header className="border-b-2 border-[#b18a45] pb-7">
        <div className="flex items-center justify-between gap-6">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[5px] text-[#a17b38]">
              Executive Profile
            </p>

            <h1 className="mt-4 break-words text-4xl font-bold uppercase tracking-wide text-[#172033]">
              {personal.fullName || "YOUR NAME"}
            </h1>

            <p className="mt-2 text-lg font-medium text-slate-500">
              Professional Profile
            </p>
          </div>

          {personal.profileImage && (
            <img
              src={personal.profileImage}
              alt="Profile"
              className="h-28 w-28 shrink-0 rounded-lg border-2 border-[#b18a45] object-cover"
            />
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-600">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
          {personal.github && <span>{personal.github}</span>}
          {personal.portfolio && <span>{personal.portfolio}</span>}
        </div>
      </header>

      {/* Professional Summary */}
      {(previewMode || personal.summary) && (
        <section className="mt-8">
          <h2 className="border-b border-slate-200 pb-2 text-sm font-bold uppercase tracking-[3px] text-[#a17b38]">
            Professional Summary
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            {personal.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mt-8">
          <h2 className="border-b border-slate-200 pb-2 text-sm font-bold uppercase tracking-[3px] text-[#a17b38]">
            Professional Experience
          </h2>

          {experience.map((exp, i) => (
            <div key={i} className="mt-5">
              <div className="flex justify-between gap-4">
                <h3 className="font-bold text-slate-800">{exp.role}</h3>
                <span className="whitespace-nowrap text-xs text-slate-500">
                  {exp.startDate} – {exp.endDate}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#98702f]">
                {exp.company}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {exp.description}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mt-8">
          <h2 className="border-b border-slate-200 pb-2 text-sm font-bold uppercase tracking-[3px] text-[#a17b38]">
            Selected Projects
          </h2>

          {projects.map((project, i) => (
            <div key={i} className="mt-5">
              <h3 className="font-bold">{project.title}</h3>
              <p className="mt-1 text-xs font-semibold text-slate-500">
                {project.technologies}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {project.description}
              </p>
              {project.github && (
                <p className="mt-1 break-all text-xs text-[#98702f]">
                  GitHub: {project.github}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mt-8">
          <h2 className="border-b border-slate-200 pb-2 text-sm font-bold uppercase tracking-[3px] text-[#a17b38]">
            Education
          </h2>

          {education.map((edu, i) => (
            <div key={i} className="mt-4">
              <h3 className="font-bold">{edu.degree}</h3>
              <p className="mt-1 text-sm text-slate-600">{edu.college}</p>
              <p className="mt-1 text-xs text-slate-500">
                {edu.field} • {edu.startYear} – {edu.endYear}
              </p>
              {edu.cgpa && (
                <p className="mt-1 text-xs text-slate-500">
                  CGPA: {edu.cgpa}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mt-8">
          <h2 className="border-b border-slate-200 pb-2 text-sm font-bold uppercase tracking-[3px] text-[#a17b38]">
            Core Competencies
          </h2>

          <div className="mt-4 grid grid-cols-3 gap-x-4 gap-y-3">
            {skills.map((skill, i) => (
              <p key={i} className="text-sm text-slate-700">
                • {skill}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="mt-8">
          <h2 className="border-b border-slate-200 pb-2 text-sm font-bold uppercase tracking-[3px] text-[#a17b38]">
            Certifications
          </h2>

          {certifications.map((cert, i) => (
            <div key={i} className="mt-4">
              <h3 className="text-sm font-bold">{cert.title}</h3>
              <p className="mt-1 text-xs text-slate-500">
                {cert.issuer} {cert.year && `• ${cert.year}`}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <section className="mt-8">
          <h2 className="border-b border-slate-200 pb-2 text-sm font-bold uppercase tracking-[3px] text-[#a17b38]">
            Achievements
          </h2>

          {achievements.map((achievement, i) => (
            <p key={i} className="mt-3 text-sm leading-6 text-slate-600">
              • {achievement.title}
            </p>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="mt-8">
          <h2 className="border-b border-slate-200 pb-2 text-sm font-bold uppercase tracking-[3px] text-[#a17b38]">
            Languages
          </h2>

          <div className="mt-3 flex flex-wrap gap-5">
            {languages.map((language, i) => (
              <span key={i} className="text-sm text-slate-600">
                {language.name}
              </span>
            ))}
          </div>
        </section>
      )}

      <footer className="mt-10 border-t border-[#b18a45] pt-3 text-center text-[10px] uppercase tracking-[3px] text-slate-400">
        Professional • Reliable • Results Driven
      </footer>
    </div>
  );
};

export default Executive;
