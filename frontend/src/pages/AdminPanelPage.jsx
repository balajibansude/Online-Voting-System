import { useState } from "react";
import { toast } from "react-hot-toast";
import { electionService } from "../services/electionService";

export default function AdminPanelPage() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    candidates: [{ name: "", party: "" }, { name: "", party: "" }],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateCandidate = (index, field, value) => {
    const updated = [...form.candidates];
    updated[index] = { ...updated[index], [field]: value };
    setForm({ ...form, candidates: updated });
  };

  const addCandidate = () => {
    setForm({
      ...form,
      candidates: [...form.candidates, { name: "", party: "" }],
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        ...form,
        candidates: form.candidates.filter((candidate) => candidate.name.trim()),
      };
      await electionService.createElection(payload);
      toast.success("Election created successfully");
    } catch {
      // Error toast is handled globally by axios interceptor.
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
      <h1 className="text-2xl font-semibold text-slate-900">Admin Panel</h1>
      <p className="mt-1 text-slate-500">Create and manage elections with a clean workflow.</p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Election Title</label>
          <input
            className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Election Title"
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Description</label>
          <textarea
            className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            placeholder="Description"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
          />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Start Date</label>
            <input
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              type="datetime-local"
              value={form.startDate}
              onChange={(event) => setForm({ ...form, startDate: event.target.value })}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">End Date</label>
            <input
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              type="datetime-local"
              value={form.endDate}
              onChange={(event) => setForm({ ...form, endDate: event.target.value })}
              required
            />
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <h2 className="text-lg font-semibold text-slate-900">Candidates</h2>
          {form.candidates.map((candidate, index) => (
            <div key={index} className="grid gap-3 md:grid-cols-2">
              <input
                className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder={`Candidate ${index + 1} Name`}
                value={candidate.name}
                onChange={(event) => updateCandidate(index, "name", event.target.value)}
                required={index < 2}
              />
              <input
                className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder="Party"
                value={candidate.party}
                onChange={(event) => updateCandidate(index, "party", event.target.value)}
              />
            </div>
          ))}
          <button
            type="button"
            onClick={addCandidate}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-100 active:scale-95"
          >
            Add Candidate
          </button>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 font-medium text-white transition-all duration-200 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Creating election..." : "Create Election"}
        </button>
      </form>
    </div>
  );
}
