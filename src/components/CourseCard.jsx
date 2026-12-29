import { Badge, Button, Card } from 'react-bootstrap';
import { ArrowRight, Clock, Globe, Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

function CourseCard({ course, isWishlisted, onToggleWishlist, onAddToCart, isInCart }) {
  const discount = course.originalPrice > course.price
    ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
    : 0;
  const priceLabel = course.price === 0
    ? 'Free'
    : `₹${course.price.toLocaleString("en-IN")}`;
  const originalPriceLabel = `₹${course.originalPrice.toLocaleString("en-IN")}`;
  let cartButtonLabel = 'Add to Cart';
  if (!course.isAvailable) {
    cartButtonLabel = 'Unavailable';
  } else if (isInCart) {
    cartButtonLabel = 'Added to Cart';
  }

  return (
    <Card className="course-card h-100 border-0 shadow-sm">
      <Link to={`/course/${course.id}`} aria-label={`Open ${course.title}`} className="course-image-wrap">
        <Card.Img variant="top" src={course.image} alt="" loading="lazy" decoding="async" className="course-image" />
        <div className="course-labels">
          {course.isBestseller && <Badge bg="warning" text="dark">Bestseller</Badge>}
          {course.isNew && <Badge bg="success">New</Badge>}
          {course.price === 0 && <Badge bg="info" text="dark">Free</Badge>}
          {!course.isAvailable && <Badge bg="danger">Unavailable</Badge>}
        </div>
      </Link>
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between gap-2 mb-2">
          <Badge bg="light" text="dark">{course.category}</Badge>
          <small className="text-muted">{course.level}</small>
        </div>
        <Card.Title as="h3" className="course-title">{course.title}</Card.Title>
        <Card.Text className="text-muted small mb-2">By {course.instructor}</Card.Text>
        <div className="course-rating mb-2">
          <Star aria-hidden="true" />
          <strong>{course.rating.toFixed(1)}</strong>
          <span>{course.enrolledStudents.toLocaleString("en-IN")} enrolled</span>
        </div>
        <div className="course-meta mb-3"><span><Clock size={15} aria-hidden="true" /> {course.durationHours} hours</span><span><Globe size={15} aria-hidden="true" /> {course.language}</span></div>
        <div className="mt-auto">
          <div className="course-price d-flex align-items-center gap-2 mb-3">
            <strong className="fs-5">{priceLabel}</strong>
            {discount > 0 && <><del className="text-muted small">{originalPriceLabel}</del><Badge bg="success">{discount}% off</Badge></>}
          </div>
          <div className="d-flex gap-2">
            <Button as={Link} to={`/course/${course.id}`} variant="dark" className="flex-grow-1" aria-label={`View ${course.title} details`}>View course <ArrowRight size={14} aria-hidden="true" /></Button>
            <Button
              variant={isWishlisted ? 'danger' : 'outline-danger'}
              className="wishlist-button"
              onClick={() => onToggleWishlist(course.id)}
              aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${course.title} ${isWishlisted ? 'from' : 'to'} wishlist`}
              aria-pressed={isWishlisted}
            >
              <Heart
                fill={isWishlisted ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </Button>
          </div>
          <Button className="w-100 mt-2" variant="outline-primary" disabled={!course.isAvailable || isInCart} onClick={() => onAddToCart(course)}>
            <ShoppingCart size={16} aria-hidden="true" /> {cartButtonLabel}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CourseCard;