import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { electionService } from "../services/electionService";

export default function DashboardPage() {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadElections() {
      try {
        const data = await electionService.listElections();
        setElections(data.elections || []);
      } catch {
        // Error toast is handled globally by axios interceptor.
      } finally {
        setLoading(false);
      }
    }
    loadElections();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-md">
        <h1 className="text-2xl font-semibold text-slate-900">Election Dashboard</h1>
        <p className="mt-1 text-slate-500">Browse active and upcoming elections.</p>
      </div>
      {loading && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-500 shadow-md">
          Loading elections...
        </div>
      )}
      {!loading && elections.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500 shadow-sm">
          <p className="text-lg font-medium text-slate-700">No elections available</p>
          <p className="mt-1 text-sm">Check back later or create one from the admin panel.</p>
        </div>
      )}
      <div className="grid gap-5 md:grid-cols-2">
        {elections.map((election) => (
          <article
            key={election._id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-200 hover:scale-[1.01] hover:shadow-lg"
          >
            <h2 className="text-lg font-semibold text-slate-900">{election.title}</h2>
            <p className="mt-2 text-sm text-slate-500">{election.description || "No description provided"}</p>
            <p className="mt-4 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
              {new Date(election.startDate).toLocaleString()} - {new Date(election.endDate).toLocaleString()}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to={`/vote/${election._id}`}
                className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:shadow-md active:scale-95"
              >
                Vote Now
              </Link>
              <Link
                to={`/results/${election._id}`}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-50 active:scale-95"
              >
                View Results
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
