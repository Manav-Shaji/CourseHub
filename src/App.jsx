import { lazy, Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { Container, Toast, ToastContainer } from 'react-bootstrap';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import './App.css';
import {
  courseWishlistToggled,
  coursesEnrolled as enrollCourses,
  enrollmentRecorded,
} from './redux/userSlice.js';
import InstructorLayout from "./Layouts/InstructorLayout.jsx";
import Protect from './utils/Protect';
import Unauthorized from './pages/Unauthorized';
import { loadFromStorage } from './redux/store.js';

const EMPTY_LIST = [];

// Load other pages only when the user opens them.
const Wishlist = lazy(() => import("./components/Wishlist"));
const MyLearning = lazy(() => import("./pages/MyLearning.jsx"));
const CourseDetails = lazy(() => import("./pages/CourseDetails"));
const Cart = lazy(() => import("./pages/Cart"));
const Auth = lazy(() => import("./pages/Auth"));
const Profile = lazy(() => import("./pages/Profile"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard.jsx"));
const EnrollmentCheckout = lazy(() => import("./pages/EnrollmentCheckout.jsx"));
const EnrollmentSuccess = lazy(() => import("./pages/EnrollmentSuccess.jsx"));
const InstructorDashboard = lazy(() => import("./Admin/InstructorDashboard.jsx"));
const StudentManagement = lazy(() => import("./Admin/StudentManagement.jsx"));
const CourseManagement = lazy(() => import("./Admin/CourseManagement.jsx"));
const CourseEditor = lazy(() => import("./Admin/CourseEditor.jsx"));

const CART_STORAGE_KEY = 'coursehub-cart';

// Public routes share the navbar, toast and footer.
function PublicLayout({ cartCount, wishlistCount, enrolledCount, notice, onCloseNotice }) {
  return (
    <>
      <Navbar cartCount={cartCount} wishlistCount={wishlistCount} enrolledCount={enrolledCount} />
      {notice && (
        <ToastContainer position="bottom-center" className="course-notice-container p-3">
          <Toast key={notice} show autohide delay={4500} onClose={onCloseNotice} className="course-notice-toast">
            <Toast.Header><strong className="me-auto">CourseHub</strong></Toast.Header>
            <Toast.Body>{notice}</Toast.Body>
          </Toast>
        </ToastContainer>
      )}
      <Outlet />
      <footer className="site-footer text-center py-4 mt-5">
        <p className="mb-0">© 2026 CourseHub. Learn at your own pace.</p>
      </footer>
    </>
  );
}

function findCatalogCourses(courseIds, courses) {
  const result = [];
  for (const courseId of courseIds) {
    const matchingCourse = courses.find((course) => course.id === courseId);
    if (matchingCourse) result.push(matchingCourse);
  }
  return result;
}

function cartMessage(course, updatedCart) {
  const total = updatedCart.reduce((sum, item) => sum + item.price, 0);
  const courseLabel = updatedCart.length === 1 ? 'course' : 'courses';
  return `${course.title} added to your cart. Price: ₹${course.price.toLocaleString("en-IN")} · ${updatedCart.length} ${courseLabel} · Total: ₹${total.toLocaleString("en-IN")}`;
}

function AppContent() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const courses = useSelector((state) => state.courses);
  const userKey = user?.email || 'guest';
  const wishlist = useSelector((state) => state.user.wishlistByUser[userKey] || EMPTY_LIST);
  const enrolledCourses = useSelector((state) => state.user.enrolledByUser[userKey] || EMPTY_LIST);
  const [cart, setCart] = useState(() =>
    findCatalogCourses(loadFromStorage(CART_STORAGE_KEY, []), courses),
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
    const updatedCart = [...cart, course];
    setCart(updatedCart);
    setNotice(cartMessage(course, updatedCart));
  };

  const removeFromCart = (courseId) => {
    setCart(cart.filter((course) => course.id !== courseId));
  };

  const enroll = (enrollment) => {
    const courseIds = enrollment.courses.map((course) => course.id);
    const currentEnrolledCourses = findCatalogCourses(courseIds, courses);
    dispatch(enrollCourses(currentEnrolledCourses));
    dispatch(enrollmentRecorded(enrollment));
    setNotice(`Enrollment completed for ${cart.length} course(s).`);
    setCart([]);
  };

  return (
      <Suspense fallback={<div className="route-loading" role="status">Loading page...</div>}>
        <Routes>
          <Route element={
            <PublicLayout
              cartCount={cart.length}
              wishlistCount={wishlist.length}
              enrolledCount={enrolledCourses.length}
              notice={notice}
              onCloseNotice={() => setNotice('')}
            />
          }>
            <Route
              path="/"
              element={
                <Home
                  courses={courses}
                  wishlist={wishlist}
                  cart={cart}
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={addToCart}
                />
              }
            />
            <Route
              path="/course/:id"
              element={<CourseDetails courses={courses} cart={cart} onAddToCart={addToCart} />}
            />
            <Route path="/wishlist" element={
              <Container className="catalog-page premium-course-home course-library-page py-4 py-lg-5">
                <Wishlist courses={courses} wishlist={wishlist} cart={cart}
                  onToggleWishlist={toggleWishlist} onAddToCart={addToCart} />
              </Container>
            } />
            <Route path="/my-learning" element={<MyLearning enrolledCourses={enrolledCourses} />} />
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
          </Route>
          <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
            <Route element={<InstructorLayout student />}>
              <Route path="/student/dashboard" element={<StudentDashboard />} />
              <Route path="/student/enrollments" element={<StudentDashboard history />} />
            </Route>
          </Route>
          <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
            <Route element={<InstructorLayout />}>
              <Route
                path="/instructor/dashboard"
                element={
                  <InstructorDashboard
                    courses={courses}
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
        </Routes>
      </Suspense>
  );
}

function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}

export default App;