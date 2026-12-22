import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

function InstructorSideNavbar() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const links = [
    { to: "/instructor/dashboard", label: "Dashboard" },
    { to: "/courses/manage", label: "Course catalog" },
    ...(currentUser?.role === "admin"
      ? [{ to: "/admin/students", label: "Students" }]
      : []),
  ];

  return (
    <aside className="admin-sidebar border-end flex-shrink-0 p-3">
      <nav className="nav flex-column gap-2" aria-label="Admin navigation">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `admin-sidebar-link nav-link${isActive ? " active fw-semibold" : ""}`
            }>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default InstructorSideNavbar;
