
import { useResume } from "../context/ResumeContext";

interface DeveloperProps {
  previewMode?: boolean;
}

const Developer = ({ previewMode = false }: DeveloperProps) => {
  const { resume } = useResume();

  const sample = {
    fullName: "JOHN DOE",
    email: "john@gmail.com",
    phone: "+91 9876543210",
    location: "Hyderabad, India",
    github: "github.com/johndoe",
    linkedin: "linkedin.com/in/johndoe",
    portfolio: "johndoe.dev",
    summary:
      "Passionate Software Developer with expertise in React, TypeScript, Python and modern web technologies. Interested in building responsive applications and practical software solutions.",
    skills: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "MongoDB",
      "Node.js",
      "Tailwind CSS",
      "Git",
    ],
  };

  const personal = previewMode
    ? { ...resume.personalInfo, ...sample, profileImage: "" }
    : resume.personalInfo;

  const skills = previewMode
    ? sample.skills
    : resume.skills.map((skill) => skill.name);

  const projects = previewMode
    ? [
        {
          title: "ResumeAI Pro",
          technologies: "React • TypeScript • FastAPI",
          description:
            "Developed an AI-powered resume builder with ATS analysis, resume editing and professional templates.",
          github: "github.com/johndoe/resumeai",
        },
        {
          title: "Women Safety App",
          technologies: "Python • Machine Learning • Streamlit",
          description:
            "Created a safety prediction application with an interactive dashboard.",
          github: "",
        },
      ]
    : resume.projects;

  const experience = previewMode
    ? [
        {
          role: "Frontend Developer Intern",
          company: "ABC Technologies",
          startDate: "Jan 2026",
          endDate: "Present",
          description:
            "Built responsive interfaces, integrated APIs and collaborated on web application development.",
        },
      ]
    : resume.experience;

  const education = previewMode
    ? [
        {
          degree: "Bachelor of Technology",
          college: "ABC Engineering College",
          field: "Computer Science and Engineering",
          startYear: "2024",
          endYear: "2028",
          cgpa: "9.0",
        },
      ]
    : resume.education;

  const certifications = previewMode
    ? [
        { title: "Python Programming", issuer: "Cisco", year: "2025" },
        { title: "Web Development", issuer: "Infosys", year: "2025" },
      ]
    : resume.certifications;

  const achievements = previewMode
    ? [
        { title: "Participated in national-level hackathons." },
        { title: "Completed multiple technical projects." },
      ]
    : resume.achievements;

  const languages = previewMode
    ? [{ name: "English" }, { name: "Hindi" }]
    : resume.languages;

  return (
    <div className="grid min-h-[1123px] w-[794px] grid-cols-3 bg-white text-gray-800 shadow-xl">

      {/* Sidebar */}
      <aside className="bg-gray-900 p-7 text-white">
        <div className="text-center">
          {personal.profileImage ? (
            <img
              src={personal.profileImage}
              alt="Profile"
              className="mx-auto h-28 w-28 rounded-full border-4 border-green-400 object-cover"
            />
          ) : (
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gray-700 text-3xl font-bold text-green-400">
              {personal.fullName?.charAt(0) || "J"}
            </div>
          )}

          <h1 className="mt-4 break-words text-2xl font-bold">
            {personal.fullName || "YOUR NAME"}
          </h1>

          <p className="mt-2 text-sm font-semibold text-green-400">
            Software Developer
          </p>
        </div>

        {/* Contact */}
        <section className="mt-9">
          <h2 className="border-b border-gray-700 pb-2 text-sm font-bold tracking-widest text-green-400">
            CONTACT
          </h2>

          <div className="mt-4 space-y-3 break-all text-xs leading-5 text-gray-300">
            {personal.email && <p>✉ {personal.email}</p>}
            {personal.phone && <p>☎ {personal.phone}</p>}
            {personal.location && <p>⌖ {personal.location}</p>}
            {personal.github && <p>GitHub: {personal.github}</p>}
            {personal.linkedin && <p>LinkedIn: {personal.linkedin}</p>}
            {personal.portfolio && <p>Portfolio: {personal.portfolio}</p>}
          </div>
        </section>

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mt-9">
            <h2 className="border-b border-gray-700 pb-2 text-sm font-bold tracking-widest text-green-400">
              TECH STACK
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="rounded bg-gray-800 px-2 py-1 text-xs text-green-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <section className="mt-9">
            <h2 className="border-b border-gray-700 pb-2 text-sm font-bold tracking-widest text-green-400">
              LANGUAGES
            </h2>

            <div className="mt-4 space-y-2 text-xs text-gray-300">
              {languages.map((language, index) => (
                <p key={index}>• {language.name}</p>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* Main Content */}
      <main className="col-span-2 p-8">

        {/* Summary */}
        {(previewMode || personal.summary) && (
          <section>
            <h2 className="border-b-2 border-green-500 pb-2 text-lg font-extrabold tracking-wide">
              ABOUT ME
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-700">
              {personal.summary}
            </p>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="mt-8">
            <h2 className="border-b-2 border-green-500 pb-2 text-lg font-extrabold tracking-wide">
              FEATURED PROJECTS
            </h2>

            {projects.map((project, index) => (
              <div key={index} className="mt-5">
                <h3 className="font-bold">{project.title}</h3>

                {project.technologies && (
                  <p className="mt-1 text-xs font-semibold text-green-700">
                    {project.technologies}
                  </p>
                )}

                <p className="mt-2 text-sm leading-6 text-gray-700">
                  {project.description}
                </p>

                {project.github && (
                  <p className="mt-1 break-all text-xs text-blue-700">
                    GitHub: {project.github}
                  </p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mt-8">
            <h2 className="border-b-2 border-green-500 pb-2 text-lg font-extrabold tracking-wide">
              EXPERIENCE
            </h2>

            {experience.map((exp, index) => (
              <div key={index} className="mt-5">
                <h3 className="font-bold">{exp.role}</h3>

                <p className="mt-1 text-xs font-medium text-green-700">
                  {exp.company} • {exp.startDate} - {exp.endDate}
                </p>

                <p className="mt-2 text-sm leading-6 text-gray-700">
                  {exp.description}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mt-8">
            <h2 className="border-b-2 border-green-500 pb-2 text-lg font-extrabold tracking-wide">
              EDUCATION
            </h2>

            {education.map((edu, index) => (
              <div key={index} className="mt-5">
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-bold">{edu.degree}</h3>
                  <span className="text-xs text-gray-500">
                    {edu.startYear} - {edu.endYear}
                  </span>
                </div>

                <p className="mt-1 text-sm">{edu.college}</p>
                <p className="text-xs text-gray-500">{edu.field}</p>

                {edu.cgpa && (
                  <p className="mt-1 text-xs font-semibold text-green-700">
                    CGPA: {edu.cgpa}
                  </p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <section className="mt-8">
            <h2 className="border-b-2 border-green-500 pb-2 text-lg font-extrabold tracking-wide">
              CERTIFICATIONS
            </h2>

            {certifications.map((cert, index) => (
              <div key={index} className="mt-3">
                <p className="text-sm font-semibold">{cert.title}</p>
                <p className="text-xs text-gray-500">
                  {cert.issuer} {cert.year && `• ${cert.year}`}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <section className="mt-8">
            <h2 className="border-b-2 border-green-500 pb-2 text-lg font-extrabold tracking-wide">
              ACHIEVEMENTS
            </h2>

            {achievements.map((achievement, index) => (
              <p key={index} className="mt-3 text-sm leading-6 text-gray-700">
                • {achievement.title}
              </p>
            ))}
          </section>
        )}
      </main>
    </div>
  );
};

export default Developer;
