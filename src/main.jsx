import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { HelmetProvider } from "react-helmet-async"
import { MotionConfig } from "framer-motion"
import App from "./App"
import { ThemeProvider } from "./context/ThemeContext"
import { I18nProvider } from "./context/I18nContext"
import { ToastProvider } from "./context/ToastContext"
import { DataProvider } from "./context/DataContext"
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HelmetProvider>
      <DataProvider>
        <ThemeProvider>
          <I18nProvider>
            <ToastProvider>
              <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                {/* Honour the OS "reduce motion" setting in every framer-motion animation */}
                <MotionConfig reducedMotion="user">
                  <App />
                </MotionConfig>
              </BrowserRouter>
            </ToastProvider>
          </I18nProvider>
        </ThemeProvider>
      </DataProvider>
    </HelmetProvider>
  </React.StrictMode>
)
