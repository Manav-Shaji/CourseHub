import { CircleUserRound, LogOut } from "lucide-react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { userLogout } from "../../redux/userSlice.js";

function InstructorNavbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(userLogout());
    navigate("/login");
  };

  return (
    <header className="dashboard-topbar d-flex justify-content-end align-items-center gap-3 p-3">
      <Link className="dashboard-topbar-action" to="/profile" title="My Profile" aria-label="My Profile">
        <CircleUserRound size={20} aria-hidden="true" />
      </Link>
      <button className="dashboard-topbar-action" type="button" title="Sign out" aria-label="Sign out" onClick={handleLogout}>
        <LogOut size={20} aria-hidden="true" />
      </button>
    </header>
  );
}

export default InstructorNavbar;
