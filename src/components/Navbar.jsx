import { useEffect, useState } from 'react';
import { Container, Nav, Navbar as BootstrapNavbar, Badge, NavDropdown } from 'react-bootstrap';
import { BookOpen, CircleUserRound, LogIn, LogOut, Moon, Sun } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toggleTheme } from '../redux/themeSlice.js';
import { userLogout } from '../redux/userSlice.js';

function Navbar({ cartCount, wishlistCount, enrolledCount }) {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const theme = useSelector((state) => state.theme.mode);

  useEffect(() => {
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [location.pathname, location.hash]);

  const closeMenu = () => setExpanded(false);
  const dashboardPath = ["admin", "seller"].includes(user?.role) ? "/instructor/dashboard" : "/student/dashboard";

  const handleLogout = () => {
    dispatch(userLogout());
    closeMenu();
    navigate("/login");
  };

  const scrollToTop = () => {
    closeMenu();
    if (location.pathname === '/' && !location.hash) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      window.scrollTo({ top: 0, behavior });
    }
  };

  return (
    <BootstrapNavbar
      bg="dark"
      variant="dark"
      expand="lg"
      sticky="top"
      expanded={expanded}
      onToggle={setExpanded}
      className="site-navbar">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="site-brand" onClick={closeMenu}>
          <BookOpen aria-hidden="true" />
          <span>
            Course<span className="site-brand__accent">Hub</span>
          </span>
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="course-navbar" />
        <BootstrapNavbar.Collapse id="course-navbar">
          <Nav className="ms-auto align-items-lg-center gap-lg-3">
            <Nav.Link as={Link} to="/" onClick={scrollToTop}>
              Explore
            </Nav.Link>
            <Nav.Link as={Link} to="/wishlist" onClick={closeMenu}>
              Wishlist <Badge bg="secondary">{wishlistCount}</Badge>
            </Nav.Link>
            <Nav.Link as={Link} to="/cart" onClick={closeMenu}>
              Cart <Badge bg="primary">{cartCount}</Badge>
            </Nav.Link>
            <Nav.Link as={Link} to="/my-learning" onClick={closeMenu}>
              My Learning <Badge bg="success">{enrolledCount}</Badge>
            </Nav.Link>
            {user ? (
              <>
                <Nav.Link as="button" type="button" title="Sign out" aria-label="Sign out" onClick={handleLogout}>
                  <LogOut size={20} aria-hidden="true" />
                </Nav.Link>
                <NavDropdown
                  title={user.name?.trim() ? <span className="course-profile-initial">{user.name.trim().charAt(0).toUpperCase()}</span> : <CircleUserRound size={20} aria-hidden="true" />}
                  id="account-dropdown"
                  align="end"
                >
                  <NavDropdown.Item as={Link} to="/profile" onClick={closeMenu}>
                    <CircleUserRound size={18} aria-hidden="true" /> My Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to={dashboardPath} onClick={closeMenu}>Dashboard</NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" title="Login" aria-label="Login" onClick={closeMenu}>
                  <LogIn size={20} aria-hidden="true" />
                </Nav.Link>
              </>
            )}
            <Nav.Link
              as="button"
              type="button"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              onClick={() => { dispatch(toggleTheme()); closeMenu(); }}
            >
              {theme === 'light' ? <Moon size={20} aria-hidden="true" /> : <Sun size={20} aria-hidden="true" />}
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;