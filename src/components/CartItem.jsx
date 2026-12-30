import { Button, Card } from 'react-bootstrap';
import { Clock, BarChart3, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

function CartItem({ course, onRemove }) {
  const priceLabel = course.price === 0
    ? 'Free'
    : `₹${course.price.toLocaleString("en-IN")}`;

  return (
    <Card className="cart-course-card">
      <Card.Body className="cart-course-body">
        <Link to={`/course/${course.id}`} className="cart-course-cover" aria-label={`Open ${course.title}`}>
          <img src={course.image} alt="" className="cart-course-image"  loading="lazy" decoding="async" />
        </Link>
        <div className="cart-course-copy">
          <span className="cart-category">{course.category}</span>
          <h3><Link to={`/course/${course.id}`}>{course.title}</Link></h3>
          <p>By {course.instructor}</p>
          <div className="cart-course-meta">
            <span><Clock size={15} aria-hidden="true" /> {course.durationHours} hours</span>
            <span><BarChart3 size={15} aria-hidden="true" /> {course.level}</span>
          </div>
        </div>
        <div className="cart-course-actions">
          <div className="cart-course-price">
            <strong>{priceLabel}</strong>
            {course.originalPrice > course.price && <del>₹{course.originalPrice.toLocaleString("en-IN")}</del>}
          </div>
          <Button variant="outline-danger" size="sm" className="cart-remove-button" aria-label={`Remove ${course.title}`} onClick={() => onRemove(course.id)}>
            <Trash2 size={15} aria-hidden="true" /> Remove
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CartItem;
