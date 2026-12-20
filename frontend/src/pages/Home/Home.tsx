
import { Link } from "react-router-dom";
import {
  FileText,
  ScanSearch,
  Sparkles,
  LayoutTemplate,
  Mic,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  WandSparkles,
  Target,
} from "lucide-react";

import Footer from "../../components/layout/Footer";

const features = [
  {
    icon: FileText,
    title: "Smart Resume Builder",
    description:
      "Create professional resumes easily by adding your education, skills, projects and experience.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: ScanSearch,
    title: "ATS Score Analyzer",
    description:
      "Analyze your resume and understand how well it matches Applicant Tracking System requirements.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Sparkles,
    title: "AI Resume Suggestions",
    description:
      "Get useful suggestions to improve your resume content, keywords and overall presentation.",
    color: "bg-amber-100 text-amber-600",
  },
  {
    icon: LayoutTemplate,
    title: "Professional Templates",
    description:
      "Choose from multiple resume templates designed for different career goals.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Mic,
    title: "Voice Assistant",
    description:
      "Interact with the assistant using voice to make your resume-building experience easier.",
    color: "bg-pink-100 text-pink-600",
  },
  {
    icon: ShieldCheck,
    title: "Resume Improvement",
    description:
      "Identify common resume mistakes and make improvements before applying for jobs.",
    color: "bg-indigo-100 text-indigo-600",
  },
];

const steps = [
  {
    number: "01",
    title: "Enter Your Details",
    description:
      "Add your personal information, education, skills, projects and experience.",
  },
  {
    number: "02",
    title: "Build Your Resume",
    description:
      "Select a professional template and create your resume in a few simple steps.",
  },
  {
    number: "03",
    title: "Analyze Your Resume",
    description:
      "Check your ATS score and discover areas that need improvement.",
  },
  {
    number: "04",
    title: "Improve & Download",
    description:
      "Apply suggestions, preview your resume and download your final document.",
  },
];

const Home = () => {
  return (
    <>
      <main className="overflow-hidden bg-white text-slate-800">

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50">
          <div className="absolute -top-24 -right-20 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-purple-200/30 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
                <Sparkles size={16} />
                AI-Powered Career Assistant
              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Build Your Resume.
                <span className="block text-blue-600">
                  Boost Your Career.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Create professional resumes, analyze ATS compatibility and
                improve your chances of getting noticed by recruiters with
                ResumeAI Pro.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/resume-builder"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
                >
                  Build My Resume
                  <ArrowRight size={19} />
                </Link>

                <Link
                  to="/ats"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
                >
                  Check ATS Score
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-600" />
                  Easy to use
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-600" />
                  Multiple templates
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-600" />
                  ATS analysis
                </span>
              </div>
            </div>

            {/* Resume Preview Illustration */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-3xl bg-blue-200/40 blur-2xl" />

              <div className="relative rounded-3xl border border-blue-100 bg-white p-5 shadow-2xl sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                      Resume Preview
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-slate-900">
                      Your Professional Profile
                    </h3>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <FileText size={27} />
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white">
                    AI
                  </div>
                  <div className="flex-1">
                    <div className="h-4 w-40 max-w-full rounded bg-slate-800" />
                    <div className="mt-3 h-2.5 w-28 rounded bg-slate-300" />
                    <div className="mt-2 h-2.5 w-36 max-w-full rounded bg-slate-200" />
                  </div>
                </div>

                <div className="mt-7 space-y-5">
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                      Professional Summary
                    </div>
                    <div className="space-y-2">
                      <div className="h-2.5 w-full rounded bg-slate-100" />
                      <div className="h-2.5 w-11/12 rounded bg-slate-100" />
                      <div className="h-2.5 w-3/4 rounded bg-slate-100" />
                    </div>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                      Skills & Expertise
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["React", "Python", "AI & ML", "JavaScript"].map(
                        (skill) => (
                          <span
                            key={skill}
                            className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700"
                          >
                            {skill}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                      Projects & Experience
                    </div>
                    <div className="space-y-2">
                      <div className="h-2.5 w-full rounded bg-slate-100" />
                      <div className="h-2.5 w-4/5 rounded bg-slate-100" />
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between rounded-xl bg-green-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-green-100 p-2 text-green-600">
                      <Target size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        ATS Analysis
                      </p>
                      <p className="text-xs text-slate-500">
                        Ready to review
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-green-700">
                    AI Powered
                  </span>
                </div>
              </div>

              <div className="absolute -right-5 top-24 hidden rounded-xl border border-slate-100 bg-white p-4 shadow-xl sm:block">
                <WandSparkles className="text-blue-600" size={25} />
                <p className="mt-2 text-xs font-bold text-slate-800">
                  Smart Suggestions
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-blue-600">
              Powerful Features
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Everything You Need to Build a Better Resume
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              One platform to create, analyze and improve your resume with
              intelligent tools.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className={`inline-flex rounded-2xl p-4 ${feature.color}`}>
                    <Icon size={27} />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    {feature.description}
                  </p>
                  <Link
                    to={
                      feature.title === "ATS Score Analyzer"
                        ? "/ats"
                        : feature.title === "Professional Templates"
                          ? "/templates"
                          : "/resume-builder"
                    }
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
                  >
                    Explore Feature
                    <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-bold uppercase tracking-widest text-blue-600">
                Simple Process
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                How ResumeAI Pro Works
              </h2>
              <p className="mt-5 leading-7 text-slate-600">
                Follow four simple steps to create and improve your resume.
              </p>
            </div>

            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.number} className="relative">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-lg font-extrabold text-white shadow-lg shadow-blue-600/20">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10">
          <div>
            <p className="font-bold uppercase tracking-widest text-blue-600">
              Why ResumeAI Pro?
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Make Your Resume Stand Out With Confidence
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              A good resume should communicate your skills and achievements
              clearly. ResumeAI Pro helps you organize your information and
              identify opportunities to improve it.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Easy resume creation and editing",
                "Multiple professional resume designs",
                "ATS score and keyword analysis",
                "Actionable resume improvement suggestions",
                "Resume preview and PDF download",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-green-600"
                  />
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-xl sm:p-12">
            <div className="rounded-2xl bg-white/10 p-5">
              <Sparkles size={35} />
              <h3 className="mt-6 text-2xl font-bold">
                Your Career Journey Starts Here
              </h3>
              <p className="mt-4 leading-7 text-blue-100">
                Take the next step towards presenting your skills,
                achievements and experience professionally.
              </p>
              <Link
                to="/resume-builder"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-blue-700 transition hover:bg-blue-50"
              >
                Create Your Resume
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-blue-600 px-6 py-16 text-center text-white">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to Build Your Professional Resume?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
            Start creating your resume and take a confident step towards
            your career goals.
          </p>
          <Link
            to="/resume-builder"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Get Started Now
            <ArrowRight size={19} />
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;
