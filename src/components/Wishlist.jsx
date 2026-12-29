import { Button } from 'react-bootstrap';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import CourseList from './CourseList';

function Wishlist({ courses, wishlist, cart, onToggleWishlist, onAddToCart }) {
  const savedCourses = courses.filter((course) => wishlist.includes(course.id));

  return (
    <section id="wishlist" className="section-anchor">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div><h1 className="section-title mb-1">Your wishlist</h1><p className="text-muted mb-0">Courses you want to explore later.</p></div>
        {savedCourses.length > 0 && <Button size="sm" variant="outline-danger" onClick={() => savedCourses.forEach((course) => onToggleWishlist(course.id))}>Clear wishlist</Button>}
      </div>
      {savedCourses.length ? (
        <CourseList courses={savedCourses} wishlist={wishlist} cart={cart} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} />
      ) : (
        <div className="empty-state text-center py-5">
          <Heart size={32} aria-hidden="true" />
          <h2 className="h4 mt-3">Your wishlist is empty</h2>
          <p>Save courses that you want to explore later.</p>
          <Button as={Link} to="/" className="course-brand-button">Explore courses</Button>
        </div>
      )}
    </section>
  );
}

export default Wishlist;