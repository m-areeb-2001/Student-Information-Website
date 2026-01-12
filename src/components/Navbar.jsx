import { Link, useLocation } from 'react-router-dom';
import { Navbar as BootstrapNavbar, Nav, Container } from 'react-bootstrap';

function Navbar() {
  const location = useLocation();

  return (
    <BootstrapNavbar bg="light" expand="lg" className="navbar fixed-top">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="fw-bold text-primary">
          <span className="fs-4">🎓</span> SSUET Student Portal
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link 
              as={Link} 
              to="/" 
              className={location.pathname === '/' ? 'active fw-bold' : ''}
            >
              Home
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/students"
              className={location.pathname === '/students' ? 'active fw-bold' : ''}
            >
              Students
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/courses"
              className={location.pathname === '/courses' ? 'active fw-bold' : ''}
            >
              Courses
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/achievements"
              className={location.pathname === '/achievements' ? 'active fw-bold' : ''}
            >
              Achievements
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/about"
              className={location.pathname === '/about' ? 'active fw-bold' : ''}
            >
              About
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
