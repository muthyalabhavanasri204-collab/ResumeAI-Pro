
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MessageSquare,
  Star,
  Send,
  CheckCircle2,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";

import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [category, setCategory] = useState("Overall Experience");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSubmitted(false);

    if (rating === 0) {
      setError("Please select a rating.");
      return;
    }

    if (!feedback.trim()) {
      setError("Please enter your feedback.");
      return;
    }

    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token") ||
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");

    if (!token) {
      setError("Please log in before submitting feedback.");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        `${API_URL}/feedback/`,
        {
          rating,
          category,
          message: feedback.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setSubmitted(true);
      setRating(0);
      setFeedback("");
      setCategory("Overall Experience");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.detail ||
          "Unable to submit feedback. Please try again."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">

        <Link
          to="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">

          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
              <MessageSquare size={28} />
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              Share Your Feedback
            </h1>

            <p className="mt-3 text-slate-500">
              Help us improve ResumeAI Pro with your valuable suggestions.
            </p>
          </div>

          {submitted && (
            <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
              <CheckCircle2 size={22} />
              <p className="font-medium">
                Thank you! Your feedback has been submitted successfully.
              </p>
            </div>
          )}

          {error && (
            <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
              <AlertCircle size={22} />
              <p className="font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">

            <div>
              <label className="mb-3 block font-semibold text-slate-800">
                How would you rate your experience?
              </label>

              <div className="flex gap-3">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} out of 5`}
                    className={`rounded-lg p-2 transition ${
                      rating >= value
                        ? "text-yellow-500"
                        : "text-slate-300 hover:text-yellow-400"
                    }`}
                  >
                    <Star
                      size={32}
                      fill={rating >= value ? "currentColor" : "none"}
                    />
                  </button>
                ))}
              </div>

              <p className="mt-2 text-sm text-slate-500">
                {rating === 0
                  ? "Select your rating"
                  : `You rated us ${rating} out of 5`}
              </p>
            </div>

            <div>
              <label
                htmlFor="category"
                className="mb-2 block font-semibold text-slate-800"
              >
                Feedback Category
              </label>

              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500"
              >
                <option>Overall Experience</option>
                <option>Resume Builder</option>
                <option>ATS Score Checker</option>
                <option>AI Resume Assistant</option>
                <option>Templates</option>
                <option>Dashboard</option>
                <option>Bug Report</option>
                <option>Feature Suggestion</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="feedback"
                className="mb-2 block font-semibold text-slate-800"
              >
                Your Feedback
              </label>

              <textarea
                id="feedback"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={5}
                maxLength={1000}
                placeholder="Tell us what you liked or what we can improve..."
                className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                required
              />

              <p className="mt-1 text-right text-xs text-slate-400">
                {feedback.length}/1000
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || rating === 0 || !feedback.trim()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                "Submitting..."
              ) : (
                <>
                  <Send size={18} />
                  Submit Feedback
                </>
              )}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
