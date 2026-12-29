import { useState } from 'react';
import { Badge, Button, Card, Col, Collapse, Container, Nav, Row } from 'react-bootstrap';
import { ArrowRight, BookOpen, Code2, GraduationCap, Layers, SlidersHorizontal } from 'lucide-react';
import CourseList from '../components/CourseList';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import SortDropdown from '../components/SortDropdown';
import { countActiveFilters, filterCourses, sortCourses } from '../utils/courseFilters.js';

const initialFilters = {
  category: '',
  level: '',
  priceType: 'all',
  rating: '0',
  minDuration: '',
  maxDuration: '',
  language: '',
};

function CourseHero({ search, onSearchChange, courseCount, topicCount, freeCount }) {
  return (
    <section className="academy-hero" aria-labelledby="hero-title">
      <div className="academy-hero-inner">
        <Badge className="academy-eyebrow"><GraduationCap size={17} aria-hidden="true" /> LEARN. BUILD. GROW.</Badge>
        <h1 id="hero-title">Build your next <span>career-ready skill.</span></h1>
        <p>Explore practical courses, find your level, and take the next step in your learning journey.</p>
        <div className="academy-search"><SearchBar value={search} onChange={onSearchChange} /></div>
        <div className="academy-hero-stats">
          <span><BookOpen size={17} aria-hidden="true" /> <strong>{courseCount}</strong> courses</span>
          <span><Layers size={17} aria-hidden="true" /> <strong>{topicCount}</strong> topics</span>
          <span><GraduationCap size={17} aria-hidden="true" /> <strong>{freeCount}</strong> free options</span>
        </div>
      </div>
    </section>
  );
}

function LearningPaths({ learningPaths, onChoosePath }) {
  return (
    <section className="academy-paths" aria-labelledby="academy-path-heading">
      <div className="academy-section-heading">
        <div><p className="section-eyebrow">CHOOSE A DIRECTION</p><h2 id="academy-path-heading">Popular learning paths</h2></div>
        <a href="#courses" className="academy-all-courses">Browse all <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
      <Row className="g-3">
        {learningPaths.map(({ category, count }, index) => {
          const Icon = [Code2, Layers, BookOpen][index];
          return (
            <Col xs={12} md={4} key={category}>
              <Card as="button" type="button" className={`academy-path-card academy-path-${index + 1} h-100 text-start`}
                onClick={() => onChoosePath(category)}>
                <Card.Body>
                  <span className="academy-path-icon"><Icon size={23} aria-hidden="true" /></span>
                  <div className="academy-path-copy"><h3>{category}</h3><p>{count} {count === 1 ? 'course' : 'courses'} to explore</p></div>
                  <ArrowRight className="academy-path-arrow" size={20} aria-hidden="true" />
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </section>
  );
}

function Home({ courses, wishlist, cart, onToggleWishlist, onAddToCart }) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState(initialFilters);
  const [sort, setSort] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const categories = [...new Set(courses.map((course) => course.category))].sort();
  const freeCount = courses.filter((course) => course.price === 0).length;
  const learningPaths = categories.map((category) => {
    const count = courses.filter((course) => course.category === category).length;
    return { category, count };
  });
  learningPaths.sort((first, second) => second.count - first.count);

  const activeFilters = countActiveFilters(filters);

  // Keep filtering and sorting separate from the JSX.
  const matchingCourses = filterCourses(courses, search, filters);
  const filteredCourses = sortCourses(matchingCourses, sort);

  function updateFilter(name, value) {
    setFilters((previous) => ({ ...previous, [name]: value }));
  }

  function resetFilters() {
    setFilters(initialFilters);
    setSearch('');
    setSort('');
  }

  function choosePath(category) {
    updateFilter('category', category);
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <Container className="catalog-page premium-course-home py-4 py-lg-5">
      <CourseHero search={search} onSearchChange={setSearch}
        courseCount={courses.length} topicCount={categories.length} freeCount={freeCount} />
      <LearningPaths learningPaths={learningPaths.slice(0, 3)} onChoosePath={choosePath} />

      <section id="courses" className="section-anchor academy-catalog" aria-labelledby="courses-title">
        <div className="catalog-toolbar academy-catalog-toolbar">
          <div>
            <p className="section-eyebrow">THE COURSE LIBRARY</p>
            <h2 className="section-title mb-1" id="courses-title">Explore courses</h2>
            <p className="results-count mb-0" aria-live="polite">Showing <strong>{filteredCourses.length}</strong> of {courses.length} courses</p>
          </div>
          <div className="academy-filter-controls">
            <div className="sort-control"><SortDropdown value={sort} onChange={setSort} /></div>
            <Button variant="outline-secondary" className="course-filter-trigger" aria-expanded={showFilters}
              aria-controls="academy-course-filters" onClick={() => setShowFilters(value => !value)}>
              <SlidersHorizontal size={18} aria-hidden="true" /> Filters{activeFilters ? ` (${activeFilters})` : ''}
            </Button>
          </div>
        </div>
        <Nav variant="pills" activeKey={filters.category || '_all'} className="academy-topic-tabs"
          aria-label="Course category shortcuts" onSelect={key => updateFilter('category', key === '_all' ? '' : key)}>
          <Nav.Item><Nav.Link as="button" type="button" eventKey="_all">All topics</Nav.Link></Nav.Item>
          {categories.map(category => <Nav.Item key={category}><Nav.Link as="button" type="button" eventKey={category}>{category}</Nav.Link></Nav.Item>)}
        </Nav>
        <Collapse in={showFilters}>
          <div id="academy-course-filters" className="academy-filter-panel">
            <FilterPanel categories={categories} filters={filters} onChange={updateFilter} onReset={resetFilters} />
          </div>
        </Collapse>
        <CourseList courses={filteredCourses} wishlist={wishlist} cart={cart} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} />
      </section>

    </Container>
  );
}

export default Home;
