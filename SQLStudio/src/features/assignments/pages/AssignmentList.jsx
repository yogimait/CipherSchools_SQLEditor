import assignments from "../assignments.data";
import AssignmentCard from "../components/AssignmentCard";

function AssignmentList() {
  return (
    <div className="assignment-list">
      <div className="assignment-list__header">
        <div>
          <h1 className="page-title">SQL Assignments</h1>
          <p className="page-subtitle">
            Work through focused SQL challenges in a clean, developer-friendly workspace.
          </p>
        </div>
      </div>

      <div className="assignment-grid">
        {assignments.map((a) => (
          <AssignmentCard key={a.id} assignment={a} />
        ))}
      </div>
    </div>
  );
}

export default AssignmentList;