import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Alert } from 'react-bootstrap';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CourseDetails from './pages/CourseDetails';
import Cart from './pages/Cart';
import './App.css';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import EnrollmentCheckout from './pages/EnrollmentCheckout.jsx';
import EnrollmentSuccess from './pages/EnrollmentSuccess.jsx';
import {
  courseWishlistToggled,
  coursesEnrolled as enrollCourses,
  enrollmentRecorded,
} from './redux/userSlice.js';
import InstructorLayout from "./Layouts/InstructorLayout.jsx";
import InstructorDashboard from "./Admin/InstructorDashboard.jsx";
import StudentManagement from "./Admin/StudentManagement.jsx";
import CourseManagement from "./Admin/CourseManagement.jsx";
import CourseEditor from "./Admin/CourseEditor.jsx";
import Protect from './utils/Protect';
import Unauthorized from './pages/Unauthorized';
import { loadFromStorage } from './redux/store.js';

const CART_STORAGE_KEY = 'coursehub-cart';

function AppContent() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const courses = useSelector((state) => state.courses);
  const userKey = user?.email || 'guest';
  const wishlist = useSelector((state) => state.user.wishlistByUser[userKey] || []);
  const enrolledCourses = useSelector((state) => state.user.enrolledByUser[userKey] || []);
  const [cart, setCart] = useState(() =>
    loadFromStorage(CART_STORAGE_KEY, [])
      .map((courseId) => courses.find((course) => course.id === courseId))
      .filter(Boolean),
  );
  const [notice, setNotice] = useState('');

  useEffect(() => {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cart.map((course) => course.id)),
    );
  }, [cart]);

  const toggleWishlist = (courseId) => {
    dispatch(courseWishlistToggled(courseId));
  };

  const addToCart = (course) => {
    if (!course.isAvailable) {
      setNotice('This course is currently unavailable.');
      return;
    }
    if (enrolledCourses.some((item) => item.id === course.id)) {
      setNotice('You are already enrolled in this course.');
      return;
    }
    if (cart.some((item) => item.id === course.id)) {
      setNotice('This course is already in your cart.');
      return;
    }
    setCart([...cart, course]);
    setNotice(`${course.title} added to your cart.`);
  };

  const removeFromCart = (courseId) => {
    setCart(cart.filter((course) => course.id !== courseId));
  };

  const enroll = (enrollment) => {
    const currentEnrolledCourses = enrollment.courses
      .map((course) =>
        courses.find((catalogCourse) => catalogCourse.id === course.id),
      )
      .filter(Boolean);
    dispatch(enrollCourses(currentEnrolledCourses));
    dispatch(enrollmentRecorded(enrollment));
    setNotice(`Enrollment completed for ${cart.length} course(s).`);
    setCart([]);
  };

  return (
    <>
      <Navbar
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        enrolledCount={enrolledCourses.length}
      />
      {notice && (
        <div className="container pt-3">
          <Alert variant="info" dismissible onClose={() => setNotice("")}>
            {notice}
          </Alert>
        </div>
      )}
      <Routes>
        <Route
          path="/"
          element={
            <Home
              courses={courses}
              wishlist={wishlist}
              cart={cart}
              enrolledCourses={enrolledCourses}
              onToggleWishlist={toggleWishlist}
              onAddToCart={addToCart}
            />
          }
        />
        <Route
          path="/course/:id"
          element={<CourseDetails courses={courses} cart={cart} onAddToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={
            <Cart cart={cart} onRemove={removeFromCart} />
          }
        />
        <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
          <Route
            path="/enrollment/checkout"
            element={
              <EnrollmentCheckout
                cart={cart}
                courses={courses}
                onCompleteEnrollment={enroll}
              />
            }
          />
          <Route
            path="/enrollment-success/:enrollmentId"
            element={<EnrollmentSuccess />}
          />
        </Route>
        <Route
          path="/profile"
          element={
            <Profile enrolledCourses={enrolledCourses} />
          }
        />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
          <Route element={<InstructorLayout cartCount={cart.length} wishlistCount={wishlist.length} enrolledCount={enrolledCourses.length} />}>
            <Route
              path="/instructor/dashboard"
              element={
                <InstructorDashboard
                  courses={courses}
                  courseLabel="courses"
                />
              }
            />
            <Route
              path="/courses/manage"
              element={<CourseManagement courses={courses} />}
            />
            <Route
              path="/courses/add"
              element={<CourseManagement courses={courses} />}
            />
            <Route
              path="/courses/:id/edit"
              element={<CourseEditor courses={courses} />}
            />
            <Route element={<Protect allowedRoles={["admin"]} />}>
              <Route
                path="/admin/students"
                element={<StudentManagement />}
              />
            </Route>
            <Route
              path="/dashboard"
              element={<Navigate to="/instructor/dashboard" replace />}
            />
            <Route
              path="/product/list"
              element={<Navigate to="/courses/manage" replace />}
            />
            <Route
              path="/product/add"
              element={<Navigate to="/courses/add" replace />}
            />
            <Route
              path="/admin/users"
              element={<Navigate to="/admin/students" replace />}
            />
            <Route
              path="/admin"
              element={<Navigate to="/instructor/dashboard" replace />}
            />
          </Route>
        </Route>
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth />} />
        <Route
          path="*"
          element={
            <main className="container py-5">
              <h2>Page not found</h2>
            </main>
          }
        />
      </Routes>
      <footer className="site-footer text-center py-4 mt-5">
        <p className="mb-0">© 2026 CourseHub. Learn at your own pace.</p>
      </footer>
    </>
  );
}

function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}

export default App;