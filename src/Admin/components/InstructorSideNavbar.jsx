import { useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, GraduationCap, LayoutDashboard, Plus, ShoppingBag, UsersRound, House } from "lucide-react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

function InstructorSideNavbar({ student = false }) {
  const [isExpanded, setIsExpanded] = useState(() => window.matchMedia("(min-width: 992px)").matches);
  const user = useSelector((state) => state.user.currentUser);
  let links;
  if (student) {
    links = [
      { to: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { to: "/student/enrollments", label: "My enrollments", icon: GraduationCap },
    ];
  } else {
    links = [
      { to: "/instructor/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { to: "/courses/manage", label: "Course catalog", icon: BookOpen },
      { to: "/courses/add", label: "Add course", icon: Plus },
      { to: "/student/enrollments", label: "My enrollments", icon: ShoppingBag },
    ];
    if (user?.role === "admin") {
      links.push({ to: "/admin/students", label: "Students", icon: UsersRound });
    }
  }
  links.push({ to: "/", label: "Return to site", icon: House });

  return (
    <aside className={`dashboard-sidebar${isExpanded ? " is-expanded" : ""}`}>
      <button
        type="button"
        className="dashboard-sidebar-toggle"
        aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        aria-expanded={isExpanded}
        aria-controls="dashboard-sidebar-navigation"
        title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        {isExpanded ? <ChevronLeft size={18} aria-hidden="true" /> : <ChevronRight size={18} aria-hidden="true" />}
      </button>
      <nav id="dashboard-sidebar-navigation" className="dashboard-side-nav" aria-label={student ? "Student navigation" : "Instructor navigation"}>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === "/"} className="dashboard-sidebar-link" aria-label={label} title={label}>
            <Icon size={18} aria-hidden="true" />
            {isExpanded && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default InstructorSideNavbar;
