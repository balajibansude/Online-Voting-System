import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { electionService } from "../services/electionService";

export default function ResultsPage() {
  const { electionId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadResults() {
      try {
        const resultsData = await electionService.getResults(electionId);
        setData(resultsData);
      } catch {
        // Error toast is handled globally by axios interceptor.
      } finally {
        setLoading(false);
      }
    }
    loadResults();
  }, [electionId]);

  if (loading) {
    return <p className="text-slate-600">Loading results...</p>;
  }

  if (!data) {
    return <p className="text-slate-600">Results unavailable.</p>;
  }

  const totalVotes = data.results.reduce((sum, result) => sum + result.votes, 0);
  const chartData = data.results.map((result) => ({
    ...result,
    percentage: totalVotes === 0 ? 0 : Number(((result.votes / totalVotes) * 100).toFixed(1)),
  }));
  const winner = chartData.reduce((top, current) => (current.votes > top.votes ? current : top), chartData[0]);

  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
      <h1 className="text-2xl font-semibold text-slate-900">{data.election.title} Results</h1>
      <p className="mt-2 text-sm text-slate-500">Total votes cast: {totalVotes}</p>
      {winner && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Winner: <span className="font-semibold">{winner.name}</span> with {winner.votes} votes ({winner.percentage}
          %)
        </div>
      )}

      <div className="mt-6 h-80 rounded-2xl border border-slate-200 p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} />
            <YAxis allowDecimals={false} tick={{ fill: "#64748b", fontSize: 12 }} />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }}
              formatter={(value, name) => {
                if (name === "votes") return [value, "Votes"];
                return [`${value}%`, "Percentage"];
              }}
            />
            <Bar dataKey="votes" fill="#2563eb" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {chartData.map((result) => (
          <div key={result.candidateId} className="rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="font-medium text-slate-900">{result.name}</p>
              <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                {result.percentage}%
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">{result.party || "Independent"}</p>
            <div className="mt-3 h-2 rounded-full bg-slate-100">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                style={{ width: `${result.percentage}%` }}
              />
            </div>
            <p className="mt-2 text-sm font-medium text-blue-700">
              {result.votes} votes
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
