import { useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Alert, Button, Container, Form } from 'react-bootstrap';
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, Layers } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { DEMO_ADMIN_EMAIL, userLogin, userRegister } from '../redux/userSlice.js';
import FormField from '../components/FormField.jsx';

const loginValues = {
  email: '',
  password: '',
};

const registrationValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const loginSchema = Yup.object({
  email: Yup.string()
    .email('Enter a valid email address')
    .required('Email is required'),
  password: Yup.string().required('Password is required'),
});

const registrationSchema = Yup.object({
  name: Yup.string().trim().required('Full name is required'),
  email: Yup.string()
    .email('Enter a valid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords do not match')
    .required('Please confirm your password'),
});

function Auth() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
  const user = useSelector((state) => state.user.currentUser);
  const [message, setMessage] = useState('');
  const isRegisterPage = location.pathname === '/register';

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  const switchMode = (nextMode) => {
    setMessage('');
    navigate(nextMode === 'register' ? '/register' : '/login', {
      state: location.state,
    });
  };

  const handleSubmit = (values) => {
    setMessage('');
    const email = values.email.trim().toLowerCase();

    if (isRegisterPage) {
      if (users.some((account) => account.email === email)) {
        setMessage('An account already uses this email.');
        return;
      }

      dispatch(
        userRegister({
          name: values.name.trim(),
          email,
          password: values.password,
          role: email === DEMO_ADMIN_EMAIL ? "admin" : "user",
        }),
      );
      setMessage('Account created. Sign in to continue.');
      navigate('/login', { state: location.state });
      return;
    }

    const account = users.find(
      (item) => item.email === email && item.password === values.password,
    );
    if (!account) {
      setMessage('Email or password is incorrect.');
      return;
    }

    dispatch(userLogin({ name: account.name, email: account.email, role: account.role || "user" }));
    navigate(location.state?.from || "/");
  };

  return (
    <Container className="academy-auth-page py-4 py-lg-5">
      <div className="academy-auth-layout">
        <aside className="academy-auth-visual">
          <div>
            <div className="academy-auth-brand"><GraduationCap size={24} aria-hidden="true" /> CourseHub</div>
            <p className="academy-auth-kicker">LEARN AT YOUR OWN PACE</p>
            <h2>Good things start with curiosity.</h2>
            <p>Build practical skills, discover new topics, and make progress one course at a time.</p>
            <div className="academy-auth-art" aria-hidden="true">
              <img src="/course-thumbnails/course-1.svg" alt="" decoding="async" />
              <img src="/course-thumbnails/course-3.svg" alt="" decoding="async" />
              <img src="/course-thumbnails/course-8.svg" alt="" decoding="async" />
            </div>
            <div className="academy-auth-benefits">
              <span><BookOpen size={17} aria-hidden="true" /> Explore courses</span>
              <span><Layers size={17} aria-hidden="true" /> Save your favourites</span>
              <span><CheckCircle2 size={17} aria-hidden="true" /> Track your learning</span>
            </div>
          </div>
        </aside>
        <section className="academy-auth-form">
            <p className="section-eyebrow">{isRegisterPage ? 'START LEARNING' : 'WELCOME TO COURSEHUB'}</p>
            <h1>{isRegisterPage ? 'Create your account' : 'Welcome back'}</h1>
            <p className="academy-auth-description">{isRegisterPage ? 'Your next skill starts here. Create an account to get started.' : 'Sign in to pick up where you left off.'}</p>

            {message && <Alert variant="info" role="status">{message}</Alert>}

            <Formik
              key={isRegisterPage ? 'register' : 'login'}
              initialValues={isRegisterPage ? registrationValues : loginValues}
              validationSchema={isRegisterPage ? registrationSchema : loginSchema}
              onSubmit={handleSubmit}
            >
              {(form) => (
                <Form noValidate onSubmit={form.handleSubmit}>
                  {isRegisterPage && (
                    <FormField form={form} name="name" label="Full name"
                      controlId="coursehub-name" autoComplete="name" placeholder="Your full name" />
                  )}
                  <FormField form={form} name="email" label="Email"
                    controlId="coursehub-email" type="email" autoComplete="email" placeholder="you@example.com" />
                  <FormField form={form} name="password" label="Password"
                    controlId="coursehub-password" type="password"
                    autoComplete={isRegisterPage ? 'new-password' : 'current-password'}
                    placeholder={isRegisterPage ? 'At least 6 characters' : 'Your password'} />
                  {isRegisterPage && (
                    <FormField form={form} name="confirmPassword" label="Confirm password"
                      controlId="coursehub-confirm-password" type="password"
                      autoComplete="new-password" placeholder="Enter your password again" />
                  )}
                  <Button type="submit" className="academy-auth-submit w-100">
                    {isRegisterPage ? 'Create account' : 'Sign in'} <ArrowRight size={18} aria-hidden="true" />
                  </Button>
                </Form>
              )}
            </Formik>

            <p className="academy-auth-switch text-center mt-4 mb-0">
              {isRegisterPage
                ? 'Already have an account? '
                : "Don't have an account? "}
              <button
                type="button"
                className="academy-auth-switch-button btn btn-link p-0 align-baseline"
                onClick={() =>
                  switchMode(isRegisterPage ? 'login' : 'register')
                }
              >
                {isRegisterPage ? 'Sign in' : 'Register'}
              </button>
            </p>
        </section>
      </div>
    </Container>
  );
}

export default Auth;
