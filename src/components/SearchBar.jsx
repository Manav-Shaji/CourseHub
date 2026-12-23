import { Form, InputGroup } from 'react-bootstrap';
import { Search } from 'lucide-react';

function SearchBar({ value, onChange }) {
  return (
    <InputGroup className="search-control">
      <InputGroup.Text className="search-control__icon" aria-hidden="true">
        <Search />
      </InputGroup.Text>
      <Form.Control
        id="course-search"
        type="search"
        size="lg"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search courses, topics, or instructors"
        aria-label="Search courses"
      />
    </InputGroup>
  );
}

export default SearchBar;