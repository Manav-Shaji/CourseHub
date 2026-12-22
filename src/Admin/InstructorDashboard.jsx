import { useSelector } from "react-redux";

function InstructorDashboard({ courses = [], courseLabel = "courses" }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const isAdmin = currentUser?.role === "admin";
  const visibleCourses = isAdmin
    ? courses
    : courses.filter(
        (course) => course.sellerEmail === currentUser?.email,
      );

  return (
    <main className="admin-page" style={{ padding: "2rem" }}>
      <section style={{ maxWidth: "960px", margin: "0 auto" }}>
        <p className="section-eyebrow">Role-specific dashboard</p>
        <h1>{isAdmin ? "Admin dashboard" : "Seller dashboard"}</h1>
        <p>
          {isAdmin
            ? `You can see all ${courseLabel}.`
            : `You can see only ${courseLabel} added by your account.`}
        </p>
        <div className="admin-table-panel" style={{ padding: "1.25rem" }}>
          <strong style={{ fontSize: "2rem" }}>{visibleCourses.length}</strong>
          <div>{courseLabel} visible to this account</div>
        </div>
      </section>
    </main>
  );
}

export default InstructorDashboard;
