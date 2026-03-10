import { useNavigate } from "react-router-dom";

function AssignmentCard({ assignment }) {
  const navigate = useNavigate();

  return (
    <div className="assignment-card">
      <div className="assignment-card__header">
        <h3 className="assignment-card__title">{assignment.title}</h3>
        <span className={`difficulty-badge difficulty-badge--${assignment.difficulty.toLowerCase()}`}>
          {assignment.difficulty}
        </span>
      </div>

      <p className="assignment-card__description">
        {assignment.description}
      </p>

      <div className="assignment-card__footer">
        <button
          className="btn-primary"
          onClick={() => navigate(`/assignment/${assignment.id}`)}
        >
          Attempt
        </button>
      </div>
    </div>
  );
}

export default AssignmentCard;