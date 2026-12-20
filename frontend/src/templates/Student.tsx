
import { useResume } from "../context/ResumeContext";

interface StudentProps {
  previewMode?: boolean;
}

const Student = ({ previewMode = false }: StudentProps) => {
  const { resume } = useResume();

  const samplePersonal = {
    fullName: "ALEX MORGAN",
    email: "alex@email.com",
    phone: "+91 9876543210",
    location: "Hyderabad, India",
    linkedin: "linkedin.com/in/alexmorgan",
    github: "github.com/alexmorgan",
    portfolio: "alexmorgan.dev",
    profileImage: "",
    summary:
      "Motivated Computer Science student with a strong foundation in programming, web development and problem-solving. Interested in building practical software solutions and learning emerging technologies.",
  };

  const personal = previewMode
    ? { ...resume.personalInfo, ...samplePersonal }
    : resume.personalInfo;

  const education = previewMode
    ? [
        {
          degree: "Bachelor of Technology",
          field: "Computer Science and Engineering",
          college: "ABC Engineering College",
          startYear: "2024",
          endYear: "2028",
          cgpa: "9.0",
        },
      ]
    : resume.education;

  const projects = previewMode
    ? [
        {
          title: "AI Resume Builder",
          technologies: "React • TypeScript • Tailwind CSS",
          description:
            "Developed a resume-building application with professional templates, resume editing and ATS analysis features.",
          github: "",
        },
        {
          title: "Student Management System",
          technologies: "Python • SQL",
          description:
            "Created a student management application to organize student records and manage academic information.",
          github: "",
        },
      ]
    : resume.projects;

  const experience = previewMode
    ? [
        {
          role: "Web Development Intern",
          company: "ABC Technologies",
          startDate: "Jan 2026",
          endDate: "Mar 2026",
          description:
            "Developed responsive web pages, worked with frontend components and collaborated on application development.",
        },
      ]
    : resume.experience;

  const skills = previewMode
    ? ["Python", "Java", "React", "JavaScript", "HTML", "CSS", "SQL", "Git"]
    : resume.skills.map((skill) => skill.name);

  const certifications = previewMode
    ? [
        { title: "Python Programming Certification", issuer: "Cisco", year: "2025" },
        { title: "Web Development Certification", issuer: "Online Academy", year: "2025" },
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
    <div className="min-h-[1123px] w-[794px] bg-white p-11 text-slate-800 shadow-xl">

      {/* Header */}
      <header className="rounded-xl bg-[#eff6ff] p-7">
        <div className="flex items-center justify-between gap-5">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[4px] text-blue-700">
              Student / Fresher Resume
            </p>

            <h1 className="mt-3 break-words text-3xl font-extrabold tracking-tight text-slate-900">
              {personal.fullName || "YOUR NAME"}
            </h1>

            <p className="mt-2 text-sm font-medium text-blue-800">
              Student • Aspiring Professional
            </p>
          </div>

          {personal.profileImage && (
            <img
              src={personal.profileImage}
              alt="Profile"
              className="h-24 w-24 shrink-0 rounded-xl border-4 border-white object-cover shadow"
            />
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
          {personal.github && <span>{personal.github}</span>}
          {personal.portfolio && <span>{personal.portfolio}</span>}
        </div>
      </header>

      {/* Career Objective */}
      {(previewMode || personal.summary) && (
        <section className="mt-7">
          <h2 className="border-b-2 border-blue-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-blue-800">
            Career Objective
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {personal.summary}
          </p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mt-7">
          <h2 className="border-b-2 border-blue-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-blue-800">
            Education
          </h2>

          {education.map((edu, index) => (
            <div key={index} className="mt-4">
              <div className="flex justify-between gap-4">
                <h3 className="font-bold">{edu.degree}</h3>
                <span className="whitespace-nowrap text-xs text-slate-500">
                  {edu.startYear} - {edu.endYear}
                </span>
              </div>

              <p className="mt-1 text-sm text-slate-700">{edu.college}</p>

              {edu.field && (
                <p className="text-xs text-slate-500">{edu.field}</p>
              )}

              {edu.cgpa && (
                <p className="mt-1 text-xs font-semibold text-blue-700">
                  CGPA: {edu.cgpa}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mt-7">
          <h2 className="border-b-2 border-blue-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-blue-800">
            Technical Skills
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3">
            {skills.map((skill, index) => (
              <p key={index} className="text-sm text-slate-700">
                <span className="mr-2 text-blue-600">●</span>
                {skill}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mt-7">
          <h2 className="border-b-2 border-blue-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-blue-800">
            Academic Projects
          </h2>

          {projects.map((project, index) => (
            <div key={index} className="mt-4">
              <h3 className="font-bold">{project.title}</h3>

              {project.technologies && (
                <p className="mt-1 text-xs font-semibold text-blue-700">
                  {project.technologies}
                </p>
              )}

              <p className="mt-2 text-sm leading-6 text-slate-600">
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
        <section className="mt-7">
          <h2 className="border-b-2 border-blue-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-blue-800">
            Internship & Experience
          </h2>

          {experience.map((exp, index) => (
            <div key={index} className="mt-4">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-bold">{exp.role}</h3>
                <span className="text-xs text-slate-500">
                  {exp.startDate} - {exp.endDate}
                </span>
              </div>

              <p className="mt-1 text-sm text-slate-700">{exp.company}</p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {exp.description}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="mt-7">
          <h2 className="border-b-2 border-blue-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-blue-800">
            Certifications
          </h2>

          {certifications.map((cert, index) => (
            <div key={index} className="mt-3">
              <h3 className="text-sm font-semibold">{cert.title}</h3>
              <p className="text-xs text-slate-500">
                {cert.issuer} {cert.year && `• ${cert.year}`}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <section className="mt-7">
          <h2 className="border-b-2 border-blue-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-blue-800">
            Achievements
          </h2>

          {achievements.map((achievement, index) => (
            <p key={index} className="mt-3 text-sm leading-6 text-slate-600">
              • {achievement.title}
            </p>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="mt-7">
          <h2 className="border-b-2 border-blue-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-blue-800">
            Languages
          </h2>

          <div className="mt-3 flex flex-wrap gap-6">
            {languages.map((language, index) => (
              <span key={index} className="text-sm text-slate-700">
                {language.name}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Student;
