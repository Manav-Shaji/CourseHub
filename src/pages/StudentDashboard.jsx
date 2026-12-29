import { Badge, Button, Card, Col, Container, Row, Table } from "react-bootstrap";
import { BookOpen, ClipboardList, GraduationCap, IndianRupee } from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const formatPrice = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

function StudentDashboard({ history = false }) {
  const user = useSelector((state) => state.user.currentUser);
  const recordsByUser = useSelector((state) => state.user.enrollmentRecordsByUser);
  const enrolledByUser = useSelector((state) => state.user.enrolledByUser);
  const enrollments = [...(recordsByUser[user.email] || [])]
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const enrolledCourses = enrolledByUser[user.email] || [];
  const totalAmount = enrollments.reduce((total, record) => total + record.totalAmount, 0);
  const metrics = [
    { label: "Enrollment orders", value: enrollments.length, icon: ClipboardList },
    { label: "My courses", value: enrolledCourses.length, icon: GraduationCap },
    { label: "Enrollment value (demo)", value: formatPrice(totalAmount), icon: IndianRupee },
  ];

  return (
    <main className="py-4">
      <Container>
        <header className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <p className="section-eyebrow">My learning</p>
            <h1>{history ? "My enrollments" : `Welcome back, ${user.name}`}</h1>
            <p className="dashboard-muted mb-0">Track your own courses and enrollment details.</p>
          </div>
          <Button as={Link} to={history ? "/student/dashboard" : "/student/enrollments"} variant="outline-primary">
            {history ? "Back to dashboard" : "View all enrollments"}
          </Button>
        </header>
        {!history && (
          <Row className="g-3 mb-4">
            {metrics.map(({ label, value, icon: Icon }) => (
              <Col xs={12} md={4} key={label}>
                <Card className="dashboard-card h-100">
                  <Card.Body>
                    <Icon size={22} aria-hidden="true" />
                    <p className="dashboard-muted mt-2 mb-1">{label}</p>
                    <strong className="h4">{value}</strong>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
        <h2 className="h5 mb-3">{history ? "Enrollment history" : "Recent enrollments"}</h2>
        {enrollments.length === 0 ? (
          <Card className="dashboard-card text-center">
            <Card.Body className="p-4">
              <BookOpen size={32} aria-hidden="true" className="mb-2" />
              <h3 className="h5">No enrollment records yet</h3>
              <p>Explore the catalog to start learning.</p>
              <Button as={Link} to="/">Explore courses</Button>
            </Card.Body>
          </Card>
        ) : (
          <div className="d-grid gap-3">
            {(history ? enrollments : enrollments.slice(0, 3)).map((record) => (
              <Card className="dashboard-card" key={record.id}>
                <Card.Header className="d-flex flex-wrap justify-content-between gap-2">
                  <div>
                    <strong>{record.id}</strong>
                    <div className="dashboard-muted">{new Date(record.date).toLocaleString("en-IN")}</div>
                  </div>
                  <div className="text-end">
                    <Badge bg="success">Enrolled</Badge>
                    <div>{record.totalCourses} course(s) · {formatPrice(record.totalAmount)}</div>
                  </div>
                </Card.Header>
                <Card.Body className="p-0">
                  <div className="table-responsive">
                    <Table className="mb-0 align-middle dashboard-table">
                      <thead><tr><th>Course</th><th>Instructor</th><th>Price</th></tr></thead>
                      <tbody>
                        {record.courses.map((course) => (
                          <tr key={course.id}><td>{course.title}</td><td>{course.instructor}</td><td>{formatPrice(course.price)}</td></tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                  <div className="p-3 dashboard-muted small">{record.paymentMethod}. No real payment was processed.</div>
                </Card.Body>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}

export default StudentDashboard;
