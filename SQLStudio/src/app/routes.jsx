import { Routes, Route } from "react-router-dom";
import AssignmentList from "../features/assignments/pages/AssignmentList";
import AssignmentWorkspace from "../features/workspace/pages/AssignmentWorkspace";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AssignmentList />} />
      <Route path="/assignment/:id" element={<AssignmentWorkspace />} />
    </Routes>
  );
}

export default AppRoutes;
