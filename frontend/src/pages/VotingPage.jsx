import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { electionService } from "../services/electionService";

export default function VotingPage() {
  const { electionId } = useParams();
  const [election, setElection] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState("");
  const [isFetchingElection, setIsFetchingElection] = useState(true);
  const [isSubmittingVote, setIsSubmittingVote] = useState(false);
  const [hasAlreadyVoted, setHasAlreadyVoted] = useState(false);

  useEffect(() => {
    async function loadElection() {
      try {
        const [electionData, voteStatusData] = await Promise.all([
          electionService.getElection(electionId),
          electionService.getMyVoteStatus(electionId),
        ]);
        setElection(electionData.election);
        setHasAlreadyVoted(voteStatusData.hasVoted);
      } catch {
        // Error toast is handled globally by axios interceptor.
      } finally {
        setIsFetchingElection(false);
      }
    }
    loadElection();
  }, [electionId]);

  const castVote = async () => {
    setIsSubmittingVote(true);
    try {
      await electionService.castVote(electionId, selectedCandidate);
      toast.success("Vote cast successfully");
      setHasAlreadyVoted(true);
    } catch {
      // Error toast is handled globally by axios interceptor.
    } finally {
      setIsSubmittingVote(false);
    }
  };

  if (isFetchingElection) {
    return <p className="text-slate-600">Loading election...</p>;
  }

  if (!election) {
    return <p className="text-slate-600">Election not found.</p>;
  }

  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
      <h1 className="text-2xl font-semibold text-slate-900">{election.title}</h1>
      <p className="mt-2 text-slate-500">{election.description || "Choose your preferred candidate."}</p>

      <div className="mt-6 space-y-4">
        {election.candidates.map((candidate) => (
          <label
            key={candidate._id}
            className={`block rounded-2xl border p-4 transition-all duration-200 ${
              selectedCandidate === candidate._id
                ? "border-blue-500 bg-blue-50 shadow-sm"
                : "border-slate-200 bg-white hover:border-blue-300 hover:shadow-md"
            } ${hasAlreadyVoted ? "opacity-75" : "cursor-pointer"}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{candidate.name}</p>
                <p className="text-sm text-slate-500">{candidate.party || "Independent"}</p>
              </div>
              <input
                type="radio"
                name="candidate"
                value={candidate._id}
                checked={selectedCandidate === candidate._id}
                disabled={hasAlreadyVoted}
                onChange={(event) => setSelectedCandidate(event.target.value)}
                className="mt-1 h-4 w-4 accent-blue-600"
              />
            </div>
          </label>
        ))}
      </div>

      {!hasAlreadyVoted && selectedCandidate && (
        <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800">
          Please confirm your selected candidate before submitting your vote.
        </div>
      )}

      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={castVote}
          disabled={!selectedCandidate || isSubmittingVote || hasAlreadyVoted}
          className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 font-medium text-white transition-all duration-200 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmittingVote ? "Submitting vote..." : "Submit Vote"}
        </button>
        {hasAlreadyVoted && <p className="text-sm font-medium text-amber-700">You have already voted</p>}
      </div>
    </div>
  );
}
