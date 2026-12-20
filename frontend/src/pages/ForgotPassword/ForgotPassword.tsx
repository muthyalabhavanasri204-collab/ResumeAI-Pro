
import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, LockKeyhole, Sparkles } from "lucide-react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage(
      "Password reset functionality will be available after backend integration."
    );
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-xl sm:p-10">

        <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
          <LockKeyhole size={32} />
        </div>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-600">
            <Sparkles size={16} />
            Account Recovery
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900">
            Forgot Password?
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Enter the email address associated with your account.
            We'll help you recover access to your account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="flex items-center rounded-xl border border-slate-200 px-4 focus-within:border-blue-500">
              <Mail size={19} className="text-slate-400" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                required
              />
            </div>
          </div>

          {message && (
            <p className="rounded-xl bg-blue-50 p-3 text-sm text-blue-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:opacity-90"
          >
            Reset Password
          </button>
        </form>

        <Link
          to="/login"
          className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Login
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
