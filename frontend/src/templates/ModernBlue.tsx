
import { useResume } from "../context/ResumeContext";
import type { ReactNode } from "react";

interface ModernBlueProps {
  previewMode?: boolean;
}

const ModernBlue = ({ previewMode = false }: ModernBlueProps) => {
  const { resume } = useResume();
  const { personalInfo } = resume;

  const sample = previewMode;

  const showSummary = Boolean(personalInfo.summary.trim()) || sample;
  const showEducation = resume.education.length > 0 || sample;
  const showExperience = resume.experience.length > 0 || sample;
  const showProjects = resume.projects.length > 0 || sample;
  const showSkills = resume.skills.length > 0 || sample;
  const showCertifications = resume.certifications.length > 0 || sample;
  const showAchievements = resume.achievements.length > 0 || sample;
  const showLanguages = resume.languages.length > 0 || sample;

  const SectionTitle = ({ children }: { children: ReactNode }) => (
    <h2 className="mb-2 border-b border-blue-700 pb-1 text-sm font-bold tracking-widest text-blue-800">
      {children}
    </h2>
  );

  return (
    <div className="modern-blue-resume mx-auto w-full max-w-[794px] overflow-hidden bg-white text-slate-800">

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-950 to-blue-700 px-8 py-6 text-white">
        <div className="flex items-center gap-5">
          {personalInfo.profileImage ? (
            <img
              src={personalInfo.profileImage}
              alt="Profile"
              className="h-24 w-24 shrink-0 rounded-full border-4 border-white object-cover shadow-md"
            />
          ) : (
            sample && (
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-white bg-blue-500 text-3xl font-bold">
                YN
              </div>
            )
          )}

          <div className="min-w-0 flex-1">
            <h1 className="break-words text-3xl font-bold uppercase tracking-wide">
              {personalInfo.fullName || (sample ? "YOUR NAME" : "")}
            </h1>

            <p className="mt-1 text-base font-medium text-blue-100">
              {sample ? "Software Developer" : "Professional"}
            </p>

            {personalInfo.location && (
              <p className="mt-1 text-sm text-blue-100">
                {personalInfo.location}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-blue-400/40 pt-3 text-xs text-blue-50">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}

          {personalInfo.linkedin && (
            <span className="break-all">{personalInfo.linkedin}</span>
          )}

          {personalInfo.github && (
            <span className="break-all">{personalInfo.github}</span>
          )}

          {personalInfo.portfolio && (
            <span className="break-all">{personalInfo.portfolio}</span>
          )}

          {sample && !personalInfo.email && (
            <span>yourname@email.com</span>
          )}
        </div>
      </header>

      {/* Resume Content */}
      <main className="space-y-4 px-8 py-5">

        {/* Summary */}
        {showSummary && (
          <section className="break-inside-avoid">
            <SectionTitle>PROFESSIONAL SUMMARY</SectionTitle>
            <p className="text-xs leading-5 text-slate-700">
              {personalInfo.summary ||
                (sample
                  ? "Motivated professional with strong problem-solving skills and a passion for building innovative solutions."
                  : "")}
            </p>
          </section>
        )}

        {/* Education */}
        {showEducation && (
          <section className="break-inside-avoid">
            <SectionTitle>EDUCATION</SectionTitle>

            <div className="space-y-2">
              {resume.education.length > 0
                ? resume.education.map((edu, index) => (
                    <div key={index}>
                      <h3 className="text-sm font-bold text-slate-900">
                        {edu.degree} {edu.field && `- ${edu.field}`}
                      </h3>
                      <p className="text-xs">{edu.college}</p>
                      <p className="text-xs text-slate-500">
                        {edu.startYear} - {edu.endYear}
                        {edu.cgpa && ` | CGPA: ${edu.cgpa}`}
                      </p>
                    </div>
                  ))
                : sample && (
                    <div>
                      <h3 className="text-sm font-bold">
                        Bachelor of Technology
                      </h3>
                      <p className="text-xs">ABC Engineering College</p>
                      <p className="text-xs text-slate-500">
                        Computer Science | 2024 - 2028 | CGPA: 8.8
                      </p>
                    </div>
                  )}
            </div>
          </section>
        )}

        {/* Experience */}
        {showExperience && (
          <section className="break-inside-avoid">
            <SectionTitle>WORK EXPERIENCE</SectionTitle>

            <div className="space-y-2">
              {resume.experience.length > 0
                ? resume.experience.map((item, index) => (
                    <div key={index}>
                      <h3 className="text-sm font-bold">{item.role}</h3>
                      <p className="text-xs">{item.company}</p>
                      <p className="text-xs text-slate-500">
                        {item.startDate} - {item.endDate}
                      </p>
                      <p className="mt-1 whitespace-pre-line text-xs leading-5">
                        {item.description}
                      </p>
                    </div>
                  ))
                : sample && (
                    <div>
                      <h3 className="text-sm font-bold">
                        Frontend Developer Intern
                      </h3>
                      <p className="text-xs">Technology Company</p>
                      <p className="text-xs text-slate-500">2025 - 2026</p>
                      <p className="mt-1 text-xs leading-5">
                        Developed responsive user interfaces and improved
                        application usability using modern frontend technologies.
                      </p>
                    </div>
                  )}
            </div>
          </section>
        )}

        {/* Projects */}
        {showProjects && (
          <section className="break-inside-avoid">
            <SectionTitle>PROJECTS</SectionTitle>

            <div className="space-y-2">
              {resume.projects.length > 0
                ? resume.projects.map((project, index) => (
                    <div key={index}>
                      <h3 className="text-sm font-bold">{project.title}</h3>

                      {project.technologies && (
                        <p className="mt-0.5 text-xs font-medium text-blue-700">
                          {project.technologies}
                        </p>
                      )}

                      <p className="mt-1 text-xs leading-5">
                        {project.description}
                      </p>

                      {project.github && (
                        <p className="mt-1 break-all text-xs text-blue-700">
                          GitHub: {project.github}
                        </p>
                      )}
                    </div>
                  ))
                : sample && (
                    <div>
                      <h3 className="text-sm font-bold">AI Resume Builder</h3>
                      <p className="mt-0.5 text-xs text-blue-700">
                        React | TypeScript | Tailwind CSS
                      </p>
                      <p className="mt-1 text-xs leading-5">
                        Created a resume-building application with professional
                        templates and ATS analysis features.
                      </p>
                    </div>
                  )}
            </div>
          </section>
        )}

        {/* Skills */}
        {showSkills && (
          <section className="break-inside-avoid">
            <SectionTitle>TECHNICAL SKILLS</SectionTitle>

            <div className="flex flex-wrap gap-1.5">
              {(resume.skills.length > 0
                ? resume.skills.map((skill) => skill.name)
                : sample
                  ? ["React", "TypeScript", "Python", "SQL", "HTML", "CSS"]
                  : []
              ).map((skill, index) => (
                <span
                  key={index}
                  className="rounded bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-900"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {showCertifications && (
          <section className="break-inside-avoid">
            <SectionTitle>CERTIFICATIONS</SectionTitle>

            <ul className="space-y-1 text-xs">
              {resume.certifications.length > 0
                ? resume.certifications.map((item, index) => (
                    <li key={index}>
                      <strong>{item.title}</strong>
                      {item.issuer && ` - ${item.issuer}`}
                      {item.year && ` (${item.year})`}
                    </li>
                  ))
                : sample && (
                    <li>
                      Web Development Certification - Online Training
                    </li>
                  )}
            </ul>
          </section>
        )}

        {/* Achievements */}
        {showAchievements && (
          <section className="break-inside-avoid">
            <SectionTitle>ACHIEVEMENTS</SectionTitle>

            <ul className="list-disc space-y-1 pl-4 text-xs">
              {resume.achievements.length > 0
                ? resume.achievements.map((item, index) => (
                    <li key={index}>{item.title}</li>
                  ))
                : sample && (
                    <li>
                      Participated in technical projects and hackathons.
                    </li>
                  )}
            </ul>
          </section>
        )}

        {/* Languages */}
        {showLanguages && (
          <section className="break-inside-avoid">
            <SectionTitle>LANGUAGES</SectionTitle>

            <div className="flex flex-wrap gap-4 text-xs">
              {resume.languages.length > 0
                ? resume.languages.map((item, index) => (
                    <span key={index}>{item.name}</span>
                  ))
                : sample && <span>English | Telugu | Hindi</span>}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default ModernBlue;