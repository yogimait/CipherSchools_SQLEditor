import { useState } from "react";
import SQLEditor from "../components/SQLEditor";
import ResultTable from "../components/ResultTable";
import SampleDataViewer from "../components/SampleDataViewer";
import HintPanel from "../components/HintPanel";
import API from "../../../shared/api/apiClient";
import { useToast } from "../../../shared/ui/ToastProvider";

function AssignmentWorkspace() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const { addToast } = useToast();

  const executeQuery = async () => {
    try {
      const response = await API.post("/execute", {
        query,
      });

      setResult(response.data);
      addToast({
        title: "Query executed",
        description: "Your SQL ran successfully against the sample data.",
        variant: "success",
      });
    } catch (error) {
      addToast({
        title: "Query failed",
        description:
          error.response?.data?.error ||
          "Something went wrong while executing your query.",
        variant: "error",
      });
    }
  };

  return (
    <div className="workspace-page">
      <div className="workspace-page__header">
        <div>
          <h1 className="page-title">SQL Editor Workspace</h1>
          <p className="page-subtitle">
            Run queries against the sample data, inspect results, and request hints as you go.
          </p>
        </div>
      </div>

      <div className="workspace-grid">
        {/* LEFT PANEL */}
        <div className="left-panel">
          <div className="question-card">
            <div className="question-card__header">
              <h2 className="question-title">Find all employees</h2>
              <span className="difficulty-badge difficulty-badge--easy">
                Easy
              </span>
            </div>

            <p className="question-description">
              Write a SQL query to return all rows from the <code>employees</code> table.
            </p>
          </div>

          <div className="sample-card">
            <h3 className="section-title">Sample Table</h3>
            <p className="section-description">
              Use this schema and sample data as a reference when writing your query.
            </p>
            <SampleDataViewer />
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          <div className="editor-card">
            <div className="editor-card__header">
              <h3 className="section-title">SQL Editor</h3>
              <span className="editor-subtitle">Monaco-style dark editor</span>
            </div>

            <SQLEditor query={query} setQuery={setQuery} />

            <div className="action-row">
              <button className="btn-primary" onClick={executeQuery}>
                Run Query
              </button>

              <HintPanel query={query} />
            </div>
          </div>
        </div>

        {/* RESULTS PANEL */}
        <div className="result-panel">
          <div className="result-panel__header">
            <h3 className="section-title">Query Results</h3>
            <span className="result-subtitle">
              Results from the last executed query are shown below.
            </span>
          </div>

          <ResultTable data={result} />
        </div>
      </div>
    </div>
  );
}

export default AssignmentWorkspace;