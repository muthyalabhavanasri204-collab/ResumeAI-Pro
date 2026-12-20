
import { useCallback, useEffect, useState } from "react";
import {
  History,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  FileText,
  ChevronDown,
  ChevronUp,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000";

type ImprovementRecord = {
  id: number;
  section: string;
  original_content: string;
  improved_content: string;
  created_at: string;
};

type HistoryResponse = {
  total: number;
  history: ImprovementRecord[];
};

const getToken = () =>
  localStorage.getItem("access_token") ||
  localStorage.getItem("token") ||
  sessionStorage.getItem("access_token") ||
  sessionStorage.getItem("token");

const formatDate = (date: string) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleString();
};

const AIImprovementHistory = () => {
  const [records, setRecords] = useState<ImprovementRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedRecords, setExpandedRecords] = useState<number[]>([]);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in again to view your improvement history.");
      }

      const response = await fetch(
        `${API_URL}/ai/improvement-history?skip=0&limit=100`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to load AI improvement history."
        );
      }

      const historyData = data as HistoryResponse;

      setRecords(historyData.history || []);
      setTotal(historyData.total || 0);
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

  const toggleRecord = (id: number) => {
    setExpandedRecords((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl space-y-7">

        {/* Page heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-indigo-600">
              <History size={22} />
              <span className="font-semibold">ResumeAI Pro</span>
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              AI Improvement History
            </h1>

            <p className="mt-2 text-slate-600">
              View your previously applied AI resume improvements.
            </p>
          </div>

          <button
            onClick={fetchHistory}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh History
          </button>
        </div>

        {/* Total count */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700">
                <FileText size={24} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Total Applied Improvements
                </p>

                <p className="text-3xl font-bold text-slate-900">
                  {loading ? "..." : total}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-100 p-3 text-green-700">
                <CheckCircle2 size={24} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Records Loaded
                </p>

                <p className="text-3xl font-bold text-slate-900">
                  {loading ? "..." : records.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={20} className="shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-12 text-slate-600">
            <LoaderCircle size={24} className="animate-spin text-indigo-600" />
            Loading your improvement history...
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && records.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <History size={30} />
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              No improvement history yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
              Generate an AI improvement in the AI Resume Assistant
              and click Apply to Resume. Your saved improvements will
              appear here.
            </p>
          </div>
        )}

        {/* History records */}
        {!loading && records.length > 0 && (
          <div className="space-y-5">
            {records.map((record, index) => {
              const expanded = expandedRecords.includes(record.id);

              return (
                <article
                  key={record.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 font-bold text-indigo-700">
                        {records.length - index}
                      </div>

                      <div>
                        <h2 className="font-bold text-slate-900">
                          {record.section}
                        </h2>

                        <p className="mt-1 text-xs text-slate-500">
                          {formatDate(record.created_at)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                        <CheckCircle2 size={14} />
                        Applied
                      </span>

                      <button
                        onClick={() => toggleRecord(record.id)}
                        className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        {expanded ? "Hide Details" : "View Details"}

                        {expanded ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>
                    </div>
                  </div>

                  {expanded && (
                    <div className="grid gap-5 border-t border-slate-100 bg-slate-50 p-5 md:grid-cols-2">
                      <div className="rounded-xl border border-red-100 bg-white p-5">
                        <h3 className="mb-3 font-bold text-red-700">
                          Original Content
                        </h3>

                        <div className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">
                          {record.original_content}
                        </div>
                      </div>

                      <div className="rounded-xl border border-green-100 bg-white p-5">
                        <h3 className="mb-3 font-bold text-green-700">
                          AI Improved Content
                        </h3>

                        <div className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">
                          {record.improved_content}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIImprovementHistory;
