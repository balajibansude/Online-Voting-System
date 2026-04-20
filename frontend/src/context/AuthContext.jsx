import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const clearAuth = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const logoutAndRedirect = () => {
    clearAuth();
    navigate("/login", { replace: true });
  };

  const getTokenExpiry = (jwtToken) => {
    try {
      const base64Url = jwtToken.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const payload = JSON.parse(atob(base64));
      if (!payload.exp) return null;
      return payload.exp * 1000;
    } catch {
      return null;
    }
  };

  const isTokenExpired = (jwtToken) => {
    const expiresAt = getTokenExpiry(jwtToken);
    return !expiresAt || Date.now() >= expiresAt;
  };

  useEffect(() => {
    async function hydrateUser() {
      if (!token) {
        setLoading(false);
        return;
      }

      if (isTokenExpired(token)) {
        logoutAndRedirect();
        setLoading(false);
        return;
      }

      try {
        const data = await authService.getProfile();
        setUser(data.user);
      } catch {
        logoutAndRedirect();
      } finally {
        setLoading(false);
      }
    }

    hydrateUser();
  }, [token]);

  useEffect(() => {
    if (!token) return undefined;

    const expiresAt = getTokenExpiry(token);
    if (!expiresAt) {
      logoutAndRedirect();
      return undefined;
    }

    const timeoutMs = Math.max(expiresAt - Date.now(), 0);
    const timeout = window.setTimeout(() => {
      logoutAndRedirect();
    }, timeoutMs);

    return () => window.clearTimeout(timeout);
  }, [token]);

  useEffect(() => {
    const onUnauthorized = () => {
      logoutAndRedirect();
    };

    window.addEventListener("auth:unauthorized", onUnauthorized);
    return () => window.removeEventListener("auth:unauthorized", onUnauthorized);
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token),
      setAuth(data) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setUser(data.user);
      },
      logout() {
        logoutAndRedirect();
      },
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
