import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Badge } from 'react-bootstrap';
import coursesData from '../data/courses.json';

function Courses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState(coursesData);
  const [filterDepartment, setFilterDepartment] = useState('');

  const handleFilterChange = (e) => {
    const dept = e.target.value;
    setFilterDepartment(dept);
    
    if (dept) {
      setCourses(coursesData.filter(course => course.department === dept));
    } else {
      setCourses(coursesData);
    }
  };

  const departments = [...new Set(coursesData.map(c => c.department))];

  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold mb-3">Course Catalog</h1>
        <p className="lead text-muted">
          Browse through all available courses and their details
        </p>
      </div>

      {/* Filter */}
      <Row className="mb-4">
        <Col md={4}>
          <Form.Select
            size="lg"
            value={filterDepartment}
            onChange={handleFilterChange}
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </Form.Select>
        </Col>
        <Col md={8} className="text-md-end">
          <p className="text-muted pt-2">
            Showing <strong>{courses.length}</strong> course{courses.length !== 1 ? 's' : ''}
          </p>
        </Col>
      </Row>

      {/* Course Cards */}
      <Row>
        {courses.map(course => (
          <Col md={6} lg={4} key={course.code} className="mb-4">
            <Card className="course-card border-0 shadow-sm h-100">
              <Card.Header className="bg-primary text-white">
                <h5 className="mb-0">{course.code}</h5>
              </Card.Header>
              <Card.Body>
                <Card.Title className="h6 mb-3">{course.title}</Card.Title>
                <Card.Text className="text-muted small mb-2">
                  <strong>Instructor:</strong> {course.instructor}
                </Card.Text>
                <Card.Text className="text-muted small mb-2">
                  <strong>Department:</strong> {course.department}
                </Card.Text>
                <Card.Text className="mb-2">
                  <Badge bg="info" className="me-2">{course.credits} Credits</Badge>
                  <Badge bg="success">
                    {course.enrolledStudents.length} Enrolled
                  </Badge>
                </Card.Text>
                <Card.Text className="text-muted small mb-3">
                  {course.description.substring(0, 100)}...
                </Card.Text>
                <Button
                  variant="primary"
                  onClick={() => navigate(`/courses/${course.code}`)}
                  className="w-100"
                >
                  View Details →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Courses;
