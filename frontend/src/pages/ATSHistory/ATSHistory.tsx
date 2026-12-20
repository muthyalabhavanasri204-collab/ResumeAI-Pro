
import { useCallback, useEffect, useState } from "react";
import {
  History,
  RefreshCw,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  CalendarDays,
  FileText,
  LoaderCircle,
} from "lucide-react";

import ATSProgressChart from "../../components/ATSProgressChart";

const API_URL = "http://127.0.0.1:8000/ats-history/";

interface ATSHistoryRecord {
  id: number;
  overall_score: number;
  category_scores: Record<string, number> | null;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  job_description: string | null;
  created_at: string;
}

interface ATSHistoryResponse {
  message: string;
  total: number;
  history: ATSHistoryRecord[];
}

const ATSHistory = () => {
  const [history, setHistory] = useState<ATSHistoryRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError("");

    const token =
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token") ||
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    if (!token) {
      setError("Please log in to view your ATS score history.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}?skip=0&limit=100`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Your session has expired. Please log in again.");
        }

        throw new Error("Unable to load ATS score history.");
      }

      const data: ATSHistoryResponse = await response.json();

      setHistory(data.history || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading history."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-500";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    return "Needs Improvement";
  };

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString();
  };

  const chartScores = history.map((record) => ({
    id: record.id,
    score: record.overall_score,
    date: record.created_at,
  }));

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-blue-600">
              <History size={22} />
              <span className="text-sm font-semibold">
                ResumeAI Pro
              </span>
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              ATS Score History
            </h1>

            <p className="mt-2 text-slate-500">
              Track your previous resume analyses and monitor your progress.
            </p>
          </div>

          <button
            onClick={fetchHistory}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw size={17} />
            Refresh History
          </button>
        </div>

        {/* Total Analyses */}
        <div className="mb-8 rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <TrendingUp size={25} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Total ATS Analyses
              </p>

              <h2 className="text-3xl font-bold text-slate-900">
                {total}
              </h2>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center rounded-xl bg-white py-16 shadow-sm">
            <LoaderCircle
              size={35}
              className="animate-spin text-blue-600"
            />
            <p className="mt-4 text-slate-500">
              Loading your ATS history...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
            <div className="flex items-center gap-2 font-semibold">
              <AlertCircle size={20} />
              Unable to load history
            </div>

            <p className="mt-2 text-sm">{error}</p>

            <button
              onClick={fetchHistory}
              className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Progress Chart */}
        {!loading && !error && history.length > 0 && (
          <div className="mb-8">
            <ATSProgressChart scores={chartScores} />
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && history.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <FileText
              size={42}
              className="mx-auto text-slate-400"
            />

            <h2 className="mt-4 text-xl font-semibold text-slate-800">
              No ATS analyses yet
            </h2>

            <p className="mt-2 text-slate-500">
              Your previous ATS score analyses will appear here.
            </p>
          </div>
        )}

        {/* History Records */}
        {!loading && !error && history.length > 0 && (
          <div className="space-y-6">
            {history.map((record) => (
              <div
                key={record.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <CalendarDays size={16} />
                      {formatDate(record.created_at)}
                    </div>

                    <h2 className="mt-2 text-lg font-semibold text-slate-900">
                      ATS Resume Analysis #{record.id}
                    </h2>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-500">
                      Overall Score
                    </p>

                    <p className={`text-3xl font-bold ${getScoreColor(record.overall_score)}`}>
                      {Math.round(record.overall_score)}%
                    </p>

                    <p className={`text-xs font-medium ${getScoreColor(record.overall_score)}`}>
                      {getScoreLabel(record.overall_score)}
                    </p>
                  </div>
                </div>

                <div className="p-6">

                  {/* Category Scores */}
                  {record.category_scores &&
                    Object.keys(record.category_scores).length > 0 && (
                      <div className="mb-6">
                        <h3 className="mb-4 font-semibold text-slate-800">
                          Category Scores
                        </h3>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          {Object.entries(record.category_scores).map(
                            ([category, score]) => (
                              <div key={category}>
                                <div className="mb-2 flex justify-between gap-2 text-sm">
                                  <span className="capitalize text-slate-600">
                                    {category.replace(/_/g, " ")}
                                  </span>

                                  <span className="font-semibold text-slate-800">
                                    {score}%
                                  </span>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                  <div
                                    className="h-full rounded-full bg-blue-600"
                                    style={{
                                      width: `${Math.min(100, Math.max(0, score))}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}

                  {/* Strengths, Weaknesses and Recommendations */}
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

                    <div className="rounded-lg bg-green-50 p-4">
                      <h3 className="mb-3 flex items-center gap-2 font-semibold text-green-800">
                        <CheckCircle2 size={18} />
                        Strengths
                      </h3>

                      {record.strengths?.length ? (
                        <ul className="space-y-2 text-sm text-green-900">
                          {record.strengths.map((item, index) => (
                            <li key={index}>• {item}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-green-800">
                          No strengths recorded.
                        </p>
                      )}
                    </div>

                    <div className="rounded-lg bg-red-50 p-4">
                      <h3 className="mb-3 flex items-center gap-2 font-semibold text-red-800">
                        <AlertCircle size={18} />
                        Weaknesses
                      </h3>

                      {record.weaknesses?.length ? (
                        <ul className="space-y-2 text-sm text-red-900">
                          {record.weaknesses.map((item, index) => (
                            <li key={index}>• {item}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-red-800">
                          No weaknesses recorded.
                        </p>
                      )}
                    </div>

                    <div className="rounded-lg bg-blue-50 p-4">
                      <h3 className="mb-3 flex items-center gap-2 font-semibold text-blue-800">
                        <Lightbulb size={18} />
                        Recommendations
                      </h3>

                      {record.recommendations?.length ? (
                        <ul className="space-y-2 text-sm text-blue-900">
                          {record.recommendations.map((item, index) => (
                            <li key={index}>• {item}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-blue-800">
                          No recommendations recorded.
                        </p>
                      )}
                    </div>

                  </div>

                  {/* Job Description */}
                  {record.job_description && (
                    <details className="mt-5 rounded-lg border border-slate-200 p-4">
                      <summary className="cursor-pointer font-medium text-slate-700">
                        View Job Description Used
                      </summary>

                      <p className="mt-3 whitespace-pre-wrap text-sm text-slate-600">
                        {record.job_description}
                      </p>
                    </details>
                  )}

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default ATSHistory;
