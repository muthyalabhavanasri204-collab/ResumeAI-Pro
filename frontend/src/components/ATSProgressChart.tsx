
interface ScoreRecord {
  id: number;
  score: number;
  date: string;
}

interface ATSProgressChartProps {
  scores: ScoreRecord[];
}

const ATSProgressChart = ({ scores }: ATSProgressChartProps) => {
  const sortedScores = [...scores].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  if (sortedScores.length === 0) {
    return null;
  }

  const firstScore = sortedScores[0].score;
  const latestScore = sortedScores[sortedScores.length - 1].score;
  const highestScore = Math.max(
    ...sortedScores.map((item) => item.score)
  );

  const difference = latestScore - firstScore;

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    });

  const width = 760;
  const height = 280;
  const left = 42;
  const right = 24;
  const top = 20;
  const bottom = 42;

  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;

  const getX = (index: number) =>
    sortedScores.length === 1
      ? left + chartWidth / 2
      : left + (index / (sortedScores.length - 1)) * chartWidth;

  const getY = (score: number) =>
    top + chartHeight - (Math.max(0, Math.min(100, score)) / 100) * chartHeight;

  const points = sortedScores
    .map((item, index) => `${getX(index)},${getY(item.score)}`)
    .join(" ");

  const areaPoints = `${getX(0)},${height - bottom} ${points} ${getX(sortedScores.length - 1)},${height - bottom}`;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      {/* Heading */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">
          ATS Score Progress
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Monitor your resume improvement over time.
        </p>
      </div>

      {/* Score cards */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
          <p className="text-sm font-medium text-blue-700">
            Latest Score
          </p>
          <p className="mt-2 text-3xl font-bold text-blue-800">
            {latestScore}%
          </p>
          <p className="mt-1 text-xs text-blue-600">
            Most recent analysis
          </p>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
          <p className="text-sm font-medium text-emerald-700">
            Highest Score
          </p>
          <p className="mt-2 text-3xl font-bold text-emerald-800">
            {highestScore}%
          </p>
          <p className="mt-1 text-xs text-emerald-600">
            Your best result
          </p>
        </div>

        <div className="rounded-xl border border-purple-100 bg-purple-50/70 p-4">
          <p className="text-sm font-medium text-purple-700">
            Overall Change
          </p>
          <p className="mt-2 text-3xl font-bold text-purple-800">
            {difference > 0 ? "+" : ""}
            {difference.toFixed(1)} pts
          </p>
          <p className="mt-1 text-xs text-purple-600">
            Compared with first analysis
          </p>
        </div>
      </div>

      {/* Single analysis view */}
      {sortedScores.length === 1 ? (
        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-slate-800">
                Your current ATS score
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {formatDate(sortedScores[0].date)}
              </p>
            </div>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              {latestScore} / 100
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500"
              style={{
                width: `${Math.max(0, Math.min(100, latestScore))}%`,
              }}
            />
          </div>

          <div className="mt-3 flex justify-between text-xs text-slate-500">
            <span>0</span>
            <span>25</span>
            <span>50</span>
            <span>75</span>
            <span>100</span>
          </div>

          <p className="mt-5 text-sm text-slate-500">
            Complete another ATS analysis to see how your resume score
            changes over time.
          </p>
        </div>
      ) : (
        /* Multiple analysis graph */
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">
              Score History
            </h3>
            <span className="text-xs text-slate-500">
              {sortedScores.length} analyses
            </span>
          </div>

          <div className="w-full overflow-x-auto rounded-xl bg-slate-50 p-3 sm:p-4">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-auto min-w-[520px] w-full"
              role="img"
              aria-label="ATS score progress over time"
            >
              <defs>
                <linearGradient id="atsAreaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.20" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {[0, 20, 40, 60, 80, 100].map((value) => {
                const y = getY(value);

                return (
                  <g key={value}>
                    <line
                      x1={left}
                      y1={y}
                      x2={width - right}
                      y2={y}
                      stroke="#e2e8f0"
                      strokeDasharray="5 5"
                    />
                    <text
                      x={left - 10}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="11"
                      fill="#64748b"
                    >
                      {value}
                    </text>
                  </g>
                );
              })}

              <polygon
                points={areaPoints}
                fill="url(#atsAreaGradient)"
              />

              <polyline
                points={points}
                fill="none"
                stroke="#2563eb"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {sortedScores.map((record, index) => (
                <g key={record.id}>
                  <circle
                    cx={getX(index)}
                    cy={getY(record.score)}
                    r="5"
                    fill="#2563eb"
                    stroke="white"
                    strokeWidth="2"
                  >
                    <title>
                      {record.score}% - {formatDate(record.date)}
                    </title>
                  </circle>

                  <text
                    x={getX(index)}
                    y={height - 14}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#64748b"
                  >
                    {formatDate(record.date)}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      )}
    </section>
  );
};

export default ATSProgressChart;
