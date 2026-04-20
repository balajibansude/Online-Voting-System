import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AppLayout() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-bold text-white shadow">
              V
            </span>
            <span>Voting Dashboard</span>
          </Link>
          <nav className="flex items-center gap-2 text-sm font-medium">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 transition-all duration-200 ${
                  isActive ? "bg-slate-900 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 transition-all duration-200 ${
                  isActive ? "bg-slate-900 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              Admin Panel
            </NavLink>
            {!isAuthenticated ? (
              <>
                <NavLink to="/login" className="rounded-xl px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
                  Login
                </NavLink>
                <NavLink className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-white shadow transition-all duration-200 hover:scale-[1.02] hover:shadow-md active:scale-[0.98]" to="/register">
                  Register
                </NavLink>
              </>
            ) : (
              <div className="ml-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                  {(user?.name || "U").charAt(0).toUpperCase()}
                </span>
                <span className="hidden text-slate-600 sm:block">{user?.name}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-xl bg-slate-900 px-3 py-1.5 text-white transition-all duration-200 hover:bg-slate-700 active:scale-95"
                >
                  Logout
                </button>
              </div>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
