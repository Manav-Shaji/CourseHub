import { Form } from 'react-bootstrap';
import { ArrowUpDown } from 'lucide-react';

function SortDropdown({ value, onChange }) {
  return (
    <Form.Group controlId="course-sort" className="course-sort">
      <Form.Label className="course-sort__label">Sort by</Form.Label>
      <div className="course-sort__field">
        <ArrowUpDown className="course-sort__icon" aria-hidden="true" />
        <Form.Select className="course-sort__select" value={value} onChange={(event) => onChange(event.target.value)}>
          <option value="">Recommended order</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating-high">Rating: High to Low</option>
          <option value="rating-low">Rating: Low to High</option>
          <option value="popular">Most Enrolled</option>
          <option value="duration-short">Duration: Shortest First</option>
          <option value="duration-long">Duration: Longest First</option>
          <option value="title-asc">Title: A to Z</option>
          <option value="title-desc">Title: Z to A</option>
        </Form.Select>
      </div>
    </Form.Group>
  );
}

export default SortDropdown;