import { Button, Col, Container, Row } from 'react-bootstrap';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';

function Cart({ cart, onRemove }) {
  const navigate = useNavigate();

  return (
    <Container className="course-cart-page py-4 py-lg-5">
      <Link className="cart-back-link" to="/"><ArrowLeft size={16} aria-hidden="true" /> Explore courses</Link>
      <header className="cart-page-heading">
        <div>
          <p className="section-eyebrow">YOUR LEARNING JOURNEY</p>
          <h1 className="section-title mb-2">Your course cart</h1>
          <p>Review your selection and take the next step toward your goals.</p>
        </div>
        <span className="cart-count"><ShoppingBag size={18} aria-hidden="true" /> {cart.length} {cart.length === 1 ? 'course' : 'courses'}</span>
      </header>
      {cart.length === 0 ? (
        <div className="empty-state cart-empty-state text-center">
          <span className="cart-empty-icon"><ShoppingBag size={32} aria-hidden="true" /></span>
          <h3>Your cart is empty</h3>
          <p>Find a course that inspires you and start building your skills.</p>
          <Button as={Link} to="/" className="cart-primary-button">Explore courses <ArrowRight size={17} aria-hidden="true" /></Button>
        </div>
      ) : (
        <Row className="g-4 align-items-start">
          <Col lg={8}>
            <h2 className="cart-section-heading">Selected courses</h2>
            <div className="cart-item-list">
              {cart.map((course) => <CartItem key={course.id} course={course} onRemove={onRemove} />)}
            </div>
            <Link className="cart-back-link mt-3" to="/"><ArrowLeft size={16} aria-hidden="true" /> Continue exploring</Link>
          </Col>
          <Col lg={4} className="cart-summary-column">
            <CartSummary cart={cart} onCheckout={() => navigate('/enrollment/checkout')} />
          </Col>
        </Row>
      )}
    </Container>
  );
}

export default Cart;
