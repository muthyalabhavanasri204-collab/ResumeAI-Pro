
import { Link } from "react-router-dom";
import {
  FileText,
  Mail,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="rounded-xl bg-blue-600 p-3 text-white">
                <FileText size={25} />
              </div>
              <span className="text-2xl font-extrabold text-white">
                ResumeAI <span className="text-blue-400">Pro</span>
              </span>
            </Link>

            <p className="mt-5 max-w-md leading-7 text-slate-400">
              Build professional resumes, analyze ATS compatibility and
              improve your career opportunities with intelligent AI-powered
              tools.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="rounded-lg bg-white/10 p-3 text-blue-400">
                <Sparkles size={20} />
              </span>
              <p className="text-sm font-medium text-slate-300">
                Your career journey starts with a better resume.
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-bold text-white">
              Quick Links
            </h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="transition hover:text-blue-400">Home</Link></li>
              <li><Link to="/dashboard" className="transition hover:text-blue-400">Dashboard</Link></li>
              <li><Link to="/resume-builder" className="transition hover:text-blue-400">Resume Builder</Link></li>
              <li><Link to="/templates" className="transition hover:text-blue-400">Templates</Link></li>
              <li><Link to="/ats" className="transition hover:text-blue-400">ATS Checker</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-bold text-white">
              Account & Support
            </h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/profile" className="transition hover:text-blue-400">My Profile</Link></li>
              <li><Link to="/settings" className="transition hover:text-blue-400">Settings</Link></li>
              <li><Link to="/login" className="transition hover:text-blue-400">Login</Link></li>
              <li><Link to="/register" className="transition hover:text-blue-400">Create Account</Link></li>
            </ul>

            <a
              href="mailto:support@resumeaipro.com"
              className="mt-6 inline-flex items-center gap-2 text-sm text-blue-400 transition hover:text-blue-300"
            >
              <Mail size={17} />
              Contact Support
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-slate-500">
            © 2026 ResumeAI Pro. All Rights Reserved.
          </p>
          <p className="text-sm text-slate-500">
            Designed to help you build your future.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
