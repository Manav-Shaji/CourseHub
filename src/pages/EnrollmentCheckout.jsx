import { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import {
  Button,
  Col,
  Container,
  Form,
  Row,
} from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { calculateEnrollmentTotals } from "../utils/enrollment.js";

const enrollmentSchema = Yup.object({
  fullName: Yup.string().trim().required("Full name is required"),
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  paymentMethod: Yup.string().required("Select a payment option"),
});

function EnrollmentCheckout({ cart, courses, onCompleteEnrollment }) {
  const user = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();
  const [submissionStarted, setSubmissionStarted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const pricedCart = cart.map((course) => {
    const currentCourse = courses.find(
      (catalogCourse) => catalogCourse.id === course.id,
    );
    return {
      ...course,
      price: currentCourse?.price ?? course.price,
      originalPrice:
        currentCourse?.originalPrice ?? course.originalPrice,
    };
  });
  const totals = calculateEnrollmentTotals(pricedCart);
  const isFreeEnrollment = totals.subtotal === 0;

  const handleSubmit = (values, { setSubmitting }) => {
    if (submissionStarted) {
      return;
    }
    const unavailableCourse = cart.find((course) => {
      const currentCourse = courses.find(
        (catalogCourse) => catalogCourse.id === course.id,
      );
      return !currentCourse || !currentCourse.isAvailable;
    });
    if (unavailableCourse) {
      setSubmissionError(
        `${unavailableCourse.title} is no longer available for enrollment.`,
      );
      setSubmitting(false);
      return;
    }
    setSubmissionStarted(true);
    const enrollment = {
      id: `CH-${Date.now()}`,
      userEmail: user.email,
      date: new Date().toISOString(),
      courses: pricedCart.map((course) => ({
        id: course.id,
        title: course.title,
        instructor: course.instructor,
        price: course.price,
      })),
      totalCourses: cart.length,
      totalAmount: totals.subtotal,
      studentDetails: {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
      },
      paymentMethod: values.paymentMethod,
    };

    onCompleteEnrollment(enrollment);
    navigate(
      `/enrollment-success/${encodeURIComponent(enrollment.id)}`,
    );
    setSubmitting(false);
  };

  if (cart.length === 0) {
    return (
      <main className="enrollment-checkout-page">
        <Container>
          <section className="enrollment-empty">
            <h1>Your course cart is empty</h1>
            <p>Add a course before completing enrollment.</p>
            <Button as={Link} to="/" variant="primary">
              Explore courses
            </Button>
          </section>
        </Container>
      </main>
    );
  }

  return (
    <main className="enrollment-checkout-page">
      <Container>
        <header className="mb-4">
          <p className="section-eyebrow">Enrollment review</p>
          <h1>Complete enrollment</h1>
        </header>
        <Formik
          initialValues={{
            fullName: user.name || "",
            email: user.email || "",
            paymentMethod: isFreeEnrollment
              ? "Free enrollment"
              : "Demo payment (not processed)",
          }}
          validationSchema={enrollmentSchema}
          onSubmit={handleSubmit}>
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit: submitForm,
            isSubmitting,
          }) => (
            <Form noValidate onSubmit={submitForm}>
              <Row className="g-4">
                <Col lg={7}>
                  <section className="enrollment-form-panel">
                    <h2>Student details</h2>
                    <Form.Group className="mb-3" controlId="enrollment-name">
                      <Form.Label>Full name</Form.Label>
                      <Form.Control
                        name="fullName"
                        value={values.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={
                          touched.fullName && Boolean(errors.fullName)
                        }
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.fullName}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="enrollment-email">
                      <Form.Label>Email address</Form.Label>
                      <Form.Control
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.email && Boolean(errors.email)}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.email}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <fieldset className="enrollment-payment">
                      <legend>Payment option</legend>
                      <Form.Check
                        type="radio"
                        id="enrollment-payment"
                        name="paymentMethod"
                        label={
                          isFreeEnrollment
                            ? "Free enrollment"
                            : "Demo payment (not processed)"
                        }
                        value={values.paymentMethod}
                        checked
                        onChange={handleChange}
                      />
                      <p className="text-muted mb-0">
                        CourseHub is a demonstration. No real payment is
                        processed.
                      </p>
                    </fieldset>
                    {submissionError && (
                      <p className="text-danger mt-3" role="alert">
                        {submissionError}
                      </p>
                    )}
                  </section>
                </Col>
                <Col lg={5}>
                  <aside className="enrollment-summary">
                    <h2>Enrollment summary</h2>
                    {pricedCart.map((course) => (
                      <div className="enrollment-course" key={course.id}>
                        <img src={course.image} alt={course.title} />
                        <div>
                          <strong>{course.title}</strong>
                          <span>{course.instructor}</span>
                        </div>
                        <strong>
                          {course.price === 0
                            ? "Free"
                            : `₹${course.price.toLocaleString("en-IN")}`}
                        </strong>
                      </div>
                    ))}
                    <div className="enrollment-totals">
                      <div>
                        <span>Original price</span>
                        <strong>
                          ₹
                          {totals.originalTotal.toLocaleString("en-IN")}
                        </strong>
                      </div>
                      <div>
                        <span>Discount</span>
                        <strong>
                          − ₹{totals.discount.toLocaleString("en-IN")}
                        </strong>
                      </div>
                      <div className="enrollment-total">
                        <span>Total</span>
                        <strong>
                          ₹{totals.subtotal.toLocaleString("en-IN")}
                        </strong>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      className="w-100"
                      disabled={isSubmitting || submissionStarted}>
                      Complete enrollment
                    </Button>
                    <Button
                      as={Link}
                      to="/cart"
                      variant="link"
                      className="w-100 mt-2">
                      Back to course cart
                    </Button>
                  </aside>
                </Col>
              </Row>
            </Form>
          )}
        </Formik>
      </Container>
    </main>
  );
}

export default EnrollmentCheckout;
