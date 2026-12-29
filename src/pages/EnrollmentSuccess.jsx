import { Button, Card, Container } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function EnrollmentSuccess() {
  const { enrollmentId } = useParams();
  const user = useSelector((state) => state.user.currentUser);
  const userKey = user?.email || "guest";
  const enrollment = useSelector((state) =>
    (state.user.enrollmentRecordsByUser[userKey] || []).find(
      (item) => item.id === enrollmentId,
    ),
  );

  if (!enrollment) {
    return (
      <main className="enrollment-checkout-page">
        <Container>
          <section className="enrollment-empty">
            <h1>Enrollment not found</h1>
            <p>We could not find this enrollment for your account.</p>
            <Button as={Link} to="/student/enrollments" variant="primary">
              Go to my enrollments
            </Button>
          </section>
        </Container>
      </main>
    );
  }

  return (
    <main className="enrollment-checkout-page">
      <Container>
        <Card className="enrollment-success">
          <Card.Body>
            <p className="section-eyebrow">Enrollment confirmed</p>
            <h1>You're enrolled</h1>
            <p>
              Reference <strong>{enrollment.id}</strong>
            </p>
            <p>
              {enrollment.totalCourses} course
              {enrollment.totalCourses === 1 ? "" : "s"} · ₹
              {enrollment.totalAmount.toLocaleString("en-IN")}
            </p>
            <p className="text-muted">
              {enrollment.paymentMethod}. No real payment was processed.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-2">
              <Button as={Link} to="/student/enrollments" variant="primary">
                View my enrollments
              </Button>
              <Button as={Link} to="/" variant="outline-primary">
                Explore more courses
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </main>
  );
}

export default EnrollmentSuccess;
