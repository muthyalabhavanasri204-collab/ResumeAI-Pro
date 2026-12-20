
import { useEffect, useState } from "react";
import axios from "axios";
import {
  ShieldCheck,
  MessageSquare,
  Star,
  Users,
  RefreshCw,
  AlertCircle,
  LoaderCircle,
  CalendarDays,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000";

interface FeedbackItem {
  id: number;
  user_id: number;
  full_name: string;
  email: string;
  rating: number;
  category: string;
  message: string;
  created_at: string;
}

interface FeedbackResponse {
  total: number;
  average_rating: number;
  feedback: FeedbackItem[];
}

const AdminDashboard = () => {
  const [data, setData] = useState<FeedbackResponse>({
    total: 0,
    average_rating: 0,
    feedback: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFeedback = async () => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token") ||
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");

    if (!token) {
      setError("Please log in with your admin account.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await axios.get<FeedbackResponse>(
        `${API_URL}/feedback/admin`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(response.data);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status;

        if (status === 403) {
          setError("Access denied. This page is only for administrators.");
        } else if (status === 401) {
          setError("Your session has expired. Please log in again.");
        } else {
          setError(
            err.response?.data?.detail ||
            "Unable to load feedback. Please try again."
          );
        }
      } else {
        setError("Something went wrong while loading feedback.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-indigo-600">
              <ShieldCheck size={22} />
              <span className="font-semibold">Administrator Panel</span>
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-slate-500">
              Monitor and manage user feedback for ResumeAI Pro.
            </p>
          </div>

          <button
            onClick={fetchFeedback}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            <AlertCircle size={22} />
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-indigo-600">
            <LoaderCircle className="animate-spin" size={25} />
            Loading feedback...
          </div>
        ) : !error && (
          <>
            <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                  <MessageSquare size={24} />
                </div>
                <p className="text-sm text-slate-500">Total Feedback</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {data.total}
                </h2>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                  <Star size={24} />
                </div>
                <p className="text-sm text-slate-500">Average Rating</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {data.average_rating.toFixed(2)} / 5
                </h2>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                  <Users size={24} />
                </div>
                <p className="text-sm text-slate-500">Displayed Feedback</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {data.feedback.length}
                </h2>
              </div>

            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 p-6">
                <h2 className="text-xl font-bold text-slate-900">
                  User Feedback
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Feedback submitted by registered users.
                </p>
              </div>

              {data.feedback.length === 0 ? (
                <div className="p-12 text-center">
                  <MessageSquare className="mx-auto mb-3 text-slate-300" size={40} />
                  <p className="font-semibold text-slate-700">
                    No feedback submitted yet.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {data.feedback.map((item) => (
                    <div key={item.id} className="p-6">

                      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">

                        <div className="min-w-0 flex-1">
                          <div className="mb-2 flex flex-wrap items-center gap-3">
                            <h3 className="font-bold text-slate-900">
                              {item.full_name}
                            </h3>

                            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                              {item.category}
                            </span>
                          </div>

                          <p className="mb-3 text-sm text-slate-500">
                            {item.email}
                          </p>

                          <p className="whitespace-pre-wrap break-words leading-relaxed text-slate-700">
                            {item.message}
                          </p>

                          <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                            <CalendarDays size={15} />
                            {formatDate(item.created_at)}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={19}
                              className={
                                star <= item.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-slate-200"
                              }
                            />
                          ))}
                          <span className="ml-2 text-sm font-semibold text-slate-600">
                            {item.rating}/5
                          </span>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;
