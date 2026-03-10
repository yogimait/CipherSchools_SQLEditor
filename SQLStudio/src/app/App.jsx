import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import { ToastProvider } from "../shared/ui/ToastProvider";

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <div className="app-shell">
          <header className="app-header">
            <div className="app-header__brand">
              <span className="app-logo-dot" />
              <div>
                <div className="app-title">CipherSQLStudio</div>
                <div className="app-subtitle">Practice SQL Queries</div>
              </div>
            </div>
          </header>

          <main className="app-main">
            <AppRoutes />
          </main>

          <footer className="app-footer">
            <span>Built for learning SQL</span>
          </footer>
        </div>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;