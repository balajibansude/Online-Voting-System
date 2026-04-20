import { createContext, useContext, useEffect, useMemo, useState } from "react";

const UiFeedbackContext = createContext(null);

export function UiFeedbackProvider({ children }) {
  const [pendingRequests, setPendingRequests] = useState(0);

  useEffect(() => {
    const onStart = () => setPendingRequests((count) => count + 1);
    const onEnd = () => setPendingRequests((count) => Math.max(count - 1, 0));

    window.addEventListener("app:loading:start", onStart);
    window.addEventListener("app:loading:end", onEnd);

    return () => {
      window.removeEventListener("app:loading:start", onStart);
      window.removeEventListener("app:loading:end", onEnd);
    };
  }, []);

  const value = useMemo(
    () => ({
      isGlobalLoading: pendingRequests > 0,
    }),
    [pendingRequests]
  );

  return (
    <UiFeedbackContext.Provider value={value}>
      {children}
      {value.isGlobalLoading && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 backdrop-blur-[1px]">
          <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-lg">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
            Loading...
          </div>
        </div>
      )}
    </UiFeedbackContext.Provider>
  );
}

export function useUiFeedback() {
  const context = useContext(UiFeedbackContext);
  if (!context) {
    throw new Error("useUiFeedback must be used inside UiFeedbackProvider");
  }
  return context;
}
