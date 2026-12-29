import { Outlet } from "react-router-dom";
import InstructorNavbar from "../Admin/components/InstructorNavbar.jsx";
import InstructorSideNavbar from "../Admin/components/InstructorSideNavbar.jsx";

function InstructorLayout({ student = false }) {
  return (
    <div className="dashboard-shell">
      <InstructorSideNavbar key={student ? "student" : "instructor"} student={student} />
      <div className="dashboard-content">
        <InstructorNavbar />
        <Outlet />
      </div>
    </div>
  );
}

export default InstructorLayout;
