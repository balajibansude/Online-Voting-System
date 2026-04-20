import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { UiFeedbackProvider } from "./context/UiFeedbackContext";
import "./index.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <UiFeedbackProvider>
        <AuthProvider>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: "14px",
                border: "1px solid #e2e8f0",
                background: "#ffffff",
                color: "#0f172a",
                boxShadow: "0 10px 20px rgba(15, 23, 42, 0.08)",
              },
            }}
          />
        </AuthProvider>
      </UiFeedbackProvider>
    </BrowserRouter>
  </StrictMode>,
)
