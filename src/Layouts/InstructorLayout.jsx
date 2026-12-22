import { Outlet } from "react-router-dom";
import InstructorNavbar from "../Admin/components/InstructorNavbar.jsx";
import InstructorSideNavbar from "../Admin/components/InstructorSideNavbar.jsx";

function InstructorLayout(props) {
  return (
    <div className="d-flex">
      <InstructorSideNavbar />
      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        <InstructorNavbar {...props} />
        <Outlet />
      </div>
    </div>
  );
}

export default InstructorLayout;
