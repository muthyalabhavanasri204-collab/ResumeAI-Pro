
import { Link } from "react-router-dom";
import {
  FileQuestion,
  ArrowLeft,
  Home,
  Search,
  Sparkles,
} from "lucide-react";

const NotFound = () => {
  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-12">
      <div className="w-full max-w-2xl text-center">

        {/* Illustration */}
        <div className="relative mx-auto mb-8 flex h-40 w-40 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-blue-100/70" />
          <div className="absolute inset-4 rounded-full bg-indigo-100/70" />

          <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-600/20">
            <FileQuestion size={48} />
          </div>

          <Sparkles className="absolute right-1 top-4 text-amber-400" size={25} />
          <Search className="absolute bottom-3 left-0 text-indigo-500" size={25} />
        </div>

        {/* Error Code */}
        <p className="text-8xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700 sm:text-9xl">
          404
        </p>

        <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Oops! Page Not Found
        </h1>

        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-500">
          The page you're looking for may have been moved, deleted,
          or the link might be incorrect.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            <Home size={18} />
            Go to Home
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        {/* Footer */}
        <p className="mt-12 text-sm text-slate-400">
          Lost your way? ResumeAI Pro is here to help you build your future.
        </p>

        <Link
          to="/dashboard"
          className="mt-3 inline-block text-sm font-bold text-indigo-600 hover:text-indigo-800"
        >
          Visit Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
