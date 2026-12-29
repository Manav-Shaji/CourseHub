import { Button, Card } from 'react-bootstrap';
import { ArrowRight, CheckCircle2, ReceiptText } from 'lucide-react';

function CartSummary({ cart, onCheckout }) {
  const courseCount = cart.length;
  const subtotal = cart.reduce((sum, course) => sum + course.price, 0);
  const discount = cart.reduce((sum, course) => sum + Math.max(0, course.originalPrice - course.price), 0);
  const originalTotal = cart.reduce((sum, course) => sum + course.originalPrice, 0);

  return (
    <Card className="cart-summary-card">
      <Card.Body>
        <div className="cart-summary-heading"><ReceiptText size={21} aria-hidden="true" /><h2>Enrollment summary</h2></div>
        <div className="cart-summary-lines">
          <div><span>Courses</span><span>{courseCount}</span></div>
          <div><span>Original price</span><span>₹{originalTotal.toLocaleString("en-IN")}</span></div>
          <div className="cart-summary-discount"><span>Discount</span><span>− ₹{discount.toLocaleString("en-IN")}</span></div>
        </div>
        <div className="cart-summary-total"><span>Total</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div>
        {discount > 0 && <p className="cart-savings"><CheckCircle2 size={17} aria-hidden="true" /> You save ₹{discount.toLocaleString("en-IN")} on these courses.</p>}
        <Button className="cart-primary-button w-100" disabled={!courseCount} onClick={onCheckout}>Continue to enrollment <ArrowRight size={17} aria-hidden="true" /></Button>
        <p className="cart-summary-note">Enrollment is simulated locally; no payment is processed.</p>
      </Card.Body>
    </Card>
  );
}

export default CartSummary;
