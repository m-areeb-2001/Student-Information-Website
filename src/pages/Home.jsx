import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Form, InputGroup } from 'react-bootstrap';
import studentsData from '../data/students.json';
import coursesData from '../data/courses.json';
import achievementsData from '../data/achievements.json';

function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/students?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const totalStudents = studentsData.length;
  const totalCourses = coursesData.length;
  const totalAchievements = achievementsData.length;

  return (
    <div>
      {/* Hero Section */}
      <div className="hero-section text-center">
        <Container>
          <h1 className="display-4 fw-bold mb-4">Welcome to SSUET Student Portal</h1>
          <p className="lead mb-4">
            Explore student profiles, browse courses, and discover academic achievements
          </p>
          
          {/* Search Bar */}
          <Form onSubmit={handleSearch} className="search-bar">
            <InputGroup size="lg">
              <Form.Control
                type="text"
                placeholder="Search students by name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button variant="light" type="submit">
                🔍 Search
              </Button>
            </InputGroup>
          </Form>
        </Container>
      </div>

      <Container>
        {/* Statistics Cards */}
        <Row className="mb-5">
          <Col md={4} className="mb-4">
            <Card className="stat-card text-center border-0 shadow-sm">
              <Card.Body className="p-4">
                <div className="fs-1 mb-3">👥</div>
                <Card.Title className="fs-2 fw-bold text-primary">{totalStudents}</Card.Title>
                <Card.Text className="text-muted">Total Students</Card.Text>
                <Button 
                  variant="outline-primary" 
                  onClick={() => navigate('/students')}
                  className="mt-2"
                >
                  View All
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="stat-card text-center border-0 shadow-sm">
              <Card.Body className="p-4">
                <div className="fs-1 mb-3">📚</div>
                <Card.Title className="fs-2 fw-bold text-success">{totalCourses}</Card.Title>
                <Card.Text className="text-muted">Available Courses</Card.Text>
                <Button 
                  variant="outline-success" 
                  onClick={() => navigate('/courses')}
                  className="mt-2"
                >
                  View All
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="stat-card text-center border-0 shadow-sm">
              <Card.Body className="p-4">
                <div className="fs-1 mb-3">🏆</div>
                <Card.Title className="fs-2 fw-bold text-warning">{totalAchievements}</Card.Title>
                <Card.Text className="text-muted">Achievements</Card.Text>
                <Button 
                  variant="outline-warning" 
                  onClick={() => navigate('/achievements')}
                  className="mt-2"
                >
                  View All
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Recent Updates */}
        <Row>
          <Col>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-primary text-white">
                <h4 className="mb-0">Quick Navigation</h4>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={6} className="mb-3">
                    <h5>Browse Students</h5>
                    <p className="text-muted">
                      View all student profiles with detailed information including GPA, 
                      enrolled courses, and achievements.
                    </p>
                    <Button variant="primary" onClick={() => navigate('/students')}>
                      Go to Students Directory →
                    </Button>
                  </Col>
                  <Col md={6} className="mb-3">
                    <h5>Explore Courses</h5>
                    <p className="text-muted">
                      Discover available courses, view course details, instructors, 
                      and enrolled students.
                    </p>
                    <Button variant="success" onClick={() => navigate('/courses')}>
                      Go to Course Catalog →
                    </Button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;
