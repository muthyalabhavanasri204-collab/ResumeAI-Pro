
import { useResume } from "../context/ResumeContext";

interface MinimalWhiteProps {
  previewMode?: boolean;
}

const MinimalWhite = ({ previewMode = false }: MinimalWhiteProps) => {
  const { resume } = useResume();

  const sample = {
    fullName: "JOHN DOE",
    email: "john@email.com",
    phone: "+91 9876543210",
    location: "Hyderabad, India",
    linkedin: "linkedin.com/in/johndoe",
    github: "github.com/johndoe",
    portfolio: "johndoe.dev",
    profileImage: "",
    summary:
      "Dedicated software engineer with strong programming and problem-solving skills. Experienced in developing modern web applications using React, TypeScript and Python.",
  };

  const personal = previewMode
    ? { ...resume.personalInfo, ...sample }
    : resume.personalInfo;

  const education = previewMode
    ? [
        {
          degree: "B.Tech Computer Science",
          college: "ABC Engineering College",
          field: "Computer Science and Engineering",
          startYear: "2024",
          endYear: "2028",
          cgpa: "9.0",
        },
      ]
    : resume.education;

  const experience = previewMode
    ? [
        {
          role: "Web Development Intern",
          company: "XYZ Technologies",
          startDate: "Jan 2026",
          endDate: "Present",
          description:
            "Developed responsive React applications, integrated REST APIs and collaborated with the UI/UX team to improve user experience.",
        },
      ]
    : resume.experience;

  const projects = previewMode
    ? [
        {
          title: "ResumeAI Pro",
          technologies: "React • TypeScript • Tailwind CSS",
          description:
            "Built an AI-powered resume builder with ATS score checking, professional templates and PDF export functionality.",
          github: "",
        },
        {
          title: "Women Safety App",
          technologies: "Python • Machine Learning • Streamlit",
          description:
            "Developed a machine learning application to predict safety levels and display results through an interactive dashboard.",
          github: "",
        },
      ]
    : resume.projects;

  const skills = previewMode
    ? ["React", "TypeScript", "Python", "SQL", "FastAPI", "MongoDB", "Git", "Tailwind CSS"]
    : resume.skills.map((skill) => skill.name);

  const certifications = previewMode
    ? [
        {
          title: "Python Programming",
          issuer: "Cisco",
          year: "2025",
        },
      ]
    : resume.certifications;

  const achievements = previewMode
    ? [{ title: "Participated in national-level hackathons." }]
    : resume.achievements;

  const languages = previewMode
    ? [{ name: "English" }, { name: "Hindi" }]
    : resume.languages;

  const Section = ({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) => (
    <section className="mt-7">
      <h2 className="border-b-2 border-gray-300 pb-2 text-base font-bold uppercase tracking-wider text-gray-900">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );

  return (
    <div className="min-h-[1123px] w-[794px] bg-white px-12 py-11 text-gray-900 shadow-xl">

      {/* Header */}
      <header className="border-b-2 border-gray-800 pb-6">
        <div className="flex items-center justify-between gap-5">
          <div className="min-w-0 flex-1">
            <h1 className="break-words text-3xl font-bold uppercase tracking-wide">
              {personal.fullName || "YOUR NAME"}
            </h1>
            <p className="mt-2 text-sm font-medium uppercase tracking-widest text-gray-500">
              Professional Resume
            </p>
          </div>

          {personal.profileImage && (
            <img
              src={personal.profileImage}
              alt="Profile"
              className="h-24 w-24 shrink-0 rounded-full border border-gray-300 object-cover"
            />
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-600">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
          {personal.github && <span>{personal.github}</span>}
          {personal.portfolio && <span>{personal.portfolio}</span>}
        </div>
      </header>

      {/* Summary */}
      {(previewMode || personal.summary) && (
        <Section title="Professional Summary">
          <p className="text-sm leading-7 text-gray-700">
            {personal.summary}
          </p>
        </Section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <Section title="Education">
          {education.map((edu, index) => (
            <div key={index} className="mb-4">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="text-sm font-bold">{edu.degree}</h3>
                <span className="text-xs text-gray-500">
                  {edu.startYear} - {edu.endYear}
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-700">{edu.college}</p>
              <p className="text-xs text-gray-500">
                {edu.field}
                {edu.cgpa && ` • CGPA: ${edu.cgpa}`}
              </p>
            </div>
          ))}
        </Section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <Section title="Professional Experience">
          {experience.map((exp, index) => (
            <div key={index} className="mb-5">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="text-sm font-bold">{exp.role}</h3>
                <span className="text-xs text-gray-500">
                  {exp.startDate} - {exp.endDate}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-gray-700">
                {exp.company}
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-700">
                {exp.description}
              </p>
            </div>
          ))}
        </Section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <Section title="Projects">
          {projects.map((project, index) => (
            <div key={index} className="mb-5">
              <h3 className="text-sm font-bold">{project.title}</h3>
              <p className="mt-1 text-xs font-medium text-gray-500">
                {project.technologies}
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-700">
                {project.description}
              </p>
              {project.github && (
                <p className="mt-1 break-all text-xs text-gray-600">
                  GitHub: {project.github}
                </p>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <Section title="Technical Skills">
          <div className="grid grid-cols-2 gap-x-8 gap-y-2">
            {skills.map((skill, index) => (
              <p key={index} className="text-sm text-gray-700">
                • {skill}
              </p>
            ))}
          </div>
        </Section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <Section title="Certifications">
          {certifications.map((cert, index) => (
            <div key={index} className="mb-3">
              <h3 className="text-sm font-semibold">{cert.title}</h3>
              <p className="text-xs text-gray-500">
                {cert.issuer} {cert.year && `• ${cert.year}`}
              </p>
            </div>
          ))}
        </Section>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <Section title="Achievements">
          {achievements.map((achievement, index) => (
            <p key={index} className="mb-2 text-sm leading-6 text-gray-700">
              • {achievement.title}
            </p>
          ))}
        </Section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <Section title="Languages">
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {languages.map((language, index) => (
              <span key={index} className="text-sm text-gray-700">
                {language.name}
              </span>
            ))}
          </div>
        </Section>
      )}

      <footer className="mt-10 border-t border-gray-300 pt-3 text-center text-[10px] uppercase tracking-widest text-gray-400">
        Professional Resume
      </footer>
    </div>
  );
};

export default MinimalWhite;
