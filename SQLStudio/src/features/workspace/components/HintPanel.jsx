import { useState } from "react";
import API from "../../../shared/api/apiClient";
import { useToast } from "../../../shared/ui/ToastProvider";

function HintPanel({ query }) {
  const [hint, setHint] = useState("");
  const { addToast } = useToast();

  const getHint = async () => {
    try {
      const res = await API.post("/hint", {
        question: "Return all rows from employees table",
        query,
      });

      setHint(res.data.hint);
    } catch (error) {
      addToast({
        title: "Could not fetch hint",
        description: "Please try again in a moment.",
        variant: "error",
      });
    }
  };

  return (
    <div className="hint-section">
      <button className="btn-secondary" onClick={getHint}>
        Get Hint
      </button>

      {hint && <div className="hint-box">{hint}</div>}
    </div>
  );
}

export default HintPanel;