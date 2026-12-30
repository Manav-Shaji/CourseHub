import { Badge, Button, Card, Col, Container, Row } from 'react-bootstrap';
import { ArrowRight, Clock, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

function MyLearning({ enrolledCourses }) {
  return (
    <Container className="catalog-page premium-course-home course-library-page py-4 py-lg-5">
      <section id="my-learning" aria-labelledby="learning-title">
        <header className="mb-4">
          <p className="section-eyebrow">KEEP YOUR MOMENTUM</p>
          <h1 className="section-title" id="learning-title">My learning</h1>
          <p className="text-muted">Your enrolled courses, all in one place.</p>
        </header>
        {enrolledCourses.length === 0 ? (
          <div className="empty-state text-center py-5">
            <GraduationCap size={36} aria-hidden="true" />
            <h2 className="h4 mt-3">Ready when you are</h2>
            <p>Enroll in a course and it will appear here.</p>
            <Button as={Link} to="/" className="course-brand-button">Explore courses</Button>
          </div>
        ) : (
          <Row className="g-3">{enrolledCourses.map(course => (
            <Col xs={12} md={6} lg={4} key={course.id}>
              <Card className="learning-card h-100">
                <Card.Img variant="top" src={course.image} alt="" className="learning-course-image"  loading="lazy" decoding="async" />
                <Card.Body className="d-flex flex-column">
                  <Badge bg="success" className="align-self-start mb-2">Enrolled</Badge>
                  <h2 className="h5">{course.title}</h2>
                  <p className="text-muted mb-2">{course.instructor}</p>
                  <p className="small text-muted"><Clock size={15} aria-hidden="true" /> {course.durationHours} hours</p>
                  <Button as={Link} to={`/course/${course.id}`} className="course-brand-button mt-auto">View course <ArrowRight size={15} aria-hidden="true" /></Button>
                </Card.Body>
              </Card>
            </Col>
          ))}</Row>
        )}
      </section>
    </Container>
  );
}

export default MyLearning;
