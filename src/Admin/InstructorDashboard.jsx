import { Badge, Card, Col, Row, Table } from "react-bootstrap";
import { BookOpen, ClipboardList, GraduationCap, IndianRupee, ShieldCheck, Store, UsersRound } from "lucide-react";
import { useSelector } from "react-redux";
import { getReceivedEnrollments } from "../utils/enrollment.js";

const formatPrice = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

function InstructorDashboard({ courses = [] }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const users = useSelector((state) => state.user.users);
  const recordsByUser = useSelector((state) => state.user.enrollmentRecordsByUser);
  const isAdmin = currentUser?.role === "admin";
  const visibleCourses = isAdmin
    ? courses
    : courses.filter((course) => course.sellerEmail === currentUser?.email);
  const enrollments = getReceivedEnrollments(recordsByUser, courses, currentUser);
  const totalCourses = enrollments.reduce((total, record) => total + record.totalCourses, 0);
  const totalAmount = enrollments.reduce((total, record) => total + record.totalAmount, 0);

  const metrics = [
    { label: "Courses listed", value: visibleCourses.length, icon: BookOpen },
    { label: "Enrollment orders", value: enrollments.length, icon: ClipboardList },
    { label: "Courses enrolled", value: totalCourses, icon: GraduationCap },
    { label: "Enrollment value (demo)", value: formatPrice(totalAmount), icon: IndianRupee },
  ];
  function countEnrollmentsForCourse(courseId) {
    return enrollments.filter((record) => {
      return record.courses.some((course) => course.id === courseId);
    }).length;
  }

  const roles = [
    { role: "user", label: "Students", icon: UsersRound },
    { role: "seller", label: "Instructors", icon: Store },
    { role: "admin", label: "Admins", icon: ShieldCheck },
  ];

  return (
    <main className="container py-4">
      <header className="mb-4">
        <p className="section-eyebrow">CourseHub administration</p>
        <h1>{isAdmin ? "Admin dashboard" : "Instructor dashboard"}</h1>
        <p className="mb-0">{isAdmin ? "All courses and enrollments." : "Your courses and their enrollments."}</p>
      </header>
      <Row className="g-3 mb-4">
        {metrics.map(({ label, value, icon: Icon }) => (
          <Col xs={12} sm={6} xl={3} key={label}>
            <Card className="dashboard-card h-100">
              <Card.Body>
                <Icon size={22} aria-hidden="true" />
                <p className="mb-1 mt-2 dashboard-muted">{label}</p>
                <strong className="h4">{value}</strong>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <Card className="dashboard-card mb-4">
        <Card.Header className="d-flex justify-content-between align-items-center gap-2">
          <h2 className="h5 mb-0">Received enrollments</h2>
          <Badge bg="primary">{enrollments.length}</Badge>
        </Card.Header>
        <Card.Body className="p-0">
          {enrollments.length === 0 ? (
            <p className="p-3 mb-0">No enrollments received yet.</p>
          ) : (
            <div className="table-responsive">
              <Table hover className="mb-0 align-middle dashboard-table">
                <thead><tr><th>Reference</th><th>Student</th><th>Placed</th><th>Courses</th><th>Value</th><th>Status</th></tr></thead>
                <tbody>
                  {enrollments.map((record) => (
                    <tr key={record.id}>
                      <td>{record.id}</td>
                      <td>{record.studentDetails?.fullName || "Student"}<br /><small>{record.userEmail}</small></td>
                      <td>{new Date(record.date).toLocaleString("en-IN")}</td>
                      <td>{record.courses.map((course) => <div key={course.id}>{course.title}</div>)}</td>
                      <td>{formatPrice(record.totalAmount)}</td>
                      <td><Badge bg="success">Enrolled</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>
      {isAdmin && (
        <section className="mb-4">
          <h2 className="h5 mb-3">Accounts by role</h2>
          <Row className="g-3">
            {roles.map(({ role, label, icon: Icon }) => (
              <Col xs={12} md={4} key={role}>
                <Card className="dashboard-card h-100">
                  <Card.Body className="d-flex align-items-center gap-3">
                    <Icon size={24} aria-hidden="true" />
                    <div><p className="dashboard-muted mb-1">{label}</p><strong className="h4">{users.filter((user) => (user.role || "user") === role).length}</strong></div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>
      )}
      <Card className="dashboard-card">
        <Card.Header><h2 className="h5 mb-0">{isAdmin ? "Course catalog" : "My course catalog"}</h2></Card.Header>
        <Card.Body className="p-0">
          {visibleCourses.length === 0 ? (
            <p className="p-3 mb-0">No courses listed yet.</p>
          ) : (
            <div className="table-responsive">
              <Table hover className="mb-0 align-middle dashboard-table">
                <thead><tr><th>Course</th><th>Category</th><th>Price</th><th>Enrollments received</th><th>Availability</th></tr></thead>
                <tbody>
                  {visibleCourses.map((course) => (
                    <tr key={course.id}>
                      <td>{course.title}</td>
                      <td>{course.category}</td>
                      <td>{formatPrice(course.price)}</td>
                      <td>{countEnrollmentsForCourse(course.id)}</td>
                      <td><Badge bg={course.isAvailable ? "success" : "secondary"}>{course.isAvailable ? "Available" : "Unavailable"}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>
    </main>
  );
}

export default InstructorDashboard;
