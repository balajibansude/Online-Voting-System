import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-10 text-white shadow-xl">
        <p className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-medium uppercase tracking-wide">
          Secure Voting Experience
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
          Modern Online Voting Platform
        </h1>
        <p className="mt-4 max-w-2xl text-blue-100">
          Create elections, vote confidently, and view transparent results in a clean dashboard workflow.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/register"
            className="rounded-xl bg-white px-5 py-2.5 font-semibold text-blue-700 shadow transition-all duration-200 hover:scale-[1.02] hover:shadow-lg active:scale-95"
          >
            Get Started
          </Link>
          <Link
            to="/dashboard"
            className="rounded-xl border border-white/70 px-5 py-2.5 font-semibold text-white transition-all duration-200 hover:bg-white/10 active:scale-95"
          >
            Explore Dashboard
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Simple Voting", desc: "Cast votes in a few clicks with a distraction-free interface." },
          { title: "Real-Time Results", desc: "Track candidate performance with charts and percentage breakdowns." },
          { title: "Admin Friendly", desc: "Create and manage elections using clean forms and smart defaults." },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
