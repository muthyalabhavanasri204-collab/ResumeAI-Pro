import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  History,
  ArrowLeft,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Clock,
  AlertCircle,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000";

interface ImprovementRecord {
  id: number;
  section: string;
  original_content: string;
  improved_content: string;
  created_at: string;
}

const AIImprovementHistory = () => {
  const [history, setHistory] = useState<ImprovementRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const fetchHistory = async () => {
    setLoading(true);
    setError("");

    try {
      const token =
        localStorage.getItem("access_token") ||
        localStorage.getItem("token") ||
        sessionStorage.getItem("access_token") ||
        sessionStorage.getItem("token");

      if (!token) throw new Error("Please log in again.");

      const response = await fetch(
        `${API_URL}/ai/improvement-history?skip=0&limit=100`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? "Session expired. Please log in again."
            : "Unable to load improvement history."
        );
      }

      const data = await response.json();
      setHistory(data.history || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600"
        >
          <ArrowLeft size={17} /> Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <History size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                AI Improvement History
              </h1>
              <p className="text-sm text-slate-500">
                View your previously applied resume improvements.
              </p>
            </div>
          </div>

          <button
            onClick={fetchHistory}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="mb-6 rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Improvements</p>
          <p className="mt-2 text-3xl font-bold text-indigo-600">{total}</p>
        </div>

        {loading && (
          <p className="py-10 text-center text-slate-500">
            Loading improvement history...
          </p>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
            <AlertCircle className="mb-2" />
            {error}
          </div>
        )}

        {!loading && !error && history.length === 0 && (
          <div className="rounded-xl border bg-white p-10 text-center">
            <History className="mx-auto mb-3 text-slate-400" size={35} />
            <h2 className="font-bold text-slate-800">No improvements yet</h2>
            <p className="mt-2 text-sm text-slate-500">
              Apply an AI improvement to your resume to see it here.
            </p>
            <Link
              to="/ai-improvement"
              className="mt-4 inline-block rounded-lg bg-indigo-600 px-5 py-2 text-white"
            >
              Go to AI Improvement
            </Link>
          </div>
        )}

        {!loading && !error && history.map((record) => (
          <div
            key={record.id}
            className="mb-4 overflow-hidden rounded-xl border bg-white shadow-sm"
          >
            <button
              onClick={() =>
                setExpandedId(expandedId === record.id ? null : record.id)
              }
              className="flex w-full items-center justify-between gap-3 p-5 text-left hover:bg-slate-50"
            >
              <div>
                <h3 className="font-bold text-slate-800">{record.section}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <Clock size={13} />
                  {new Date(record.created_at).toLocaleString()}
                </p>
              </div>
              {expandedId === record.id ? (
                <ChevronUp />
              ) : (
                <ChevronDown />
              )}
            </button>

            {expandedId === record.id && (
              <div className="grid gap-4 border-t bg-slate-50 p-5 md:grid-cols-2">
                <div className="rounded-lg border bg-white p-4">
                  <h4 className="mb-2 font-bold text-red-600">Original Content</h4>
                  <p className="whitespace-pre-wrap text-sm text-slate-600">
                    {record.original_content}
                  </p>
                </div>
                <div className="rounded-lg border bg-white p-4">
                  <h4 className="mb-2 font-bold text-emerald-600">
                    Improved Content
                  </h4>
                  <p className="whitespace-pre-wrap text-sm text-slate-700">
                    {record.improved_content}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIImprovementHistory;
