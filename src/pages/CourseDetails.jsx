import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, ListGroup } from 'react-bootstrap';
import coursesData from '../data/courses.json';
import studentsData from '../data/students.json';

function CourseDetails() {
  const { code } = useParams();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.code === code);

  if (!course) {
    return (
      <Container className="py-5 text-center">
        <h2>Course not found</h2>
        <Button onClick={() => navigate('/courses')} className="mt-3">
          Back to Course Catalog
        </Button>
      </Container>
    );
  }

  // Get enrolled students details
  const enrolledStudents = studentsData.filter(student =>
    course.enrolledStudents.includes(student.id)
  );

  return (
    <Container className="py-5">
      <Button variant="outline-secondary" onClick={() => navigate('/courses')} className="mb-4">
        ← Back to Course Catalog
      </Button>

      <Row>
        <Col md={8}>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Header className="bg-primary text-white">
              <h3 className="mb-0">{course.code}: {course.title}</h3>
            </Card.Header>
            <Card.Body>
              <Row className="mb-3">
                <Col md={6}>
                  <p><strong>Instructor:</strong> {course.instructor}</p>
                  <p><strong>Department:</strong> {course.department}</p>
                </Col>
                <Col md={6}>
                  <p><strong>Credits:</strong> {course.credits}</p>
                  <p><strong>Semester:</strong> {course.semester}</p>
                </Col>
              </Row>
              <hr />
              <h5>Course Description</h5>
              <p className="text-muted">{course.description}</p>
            </Card.Body>
          </Card>

          {/* Course Statistics */}
          <Card className="border-0 shadow-sm mb-4">
            <Card.Header className="bg-info text-white">
              <h5 className="mb-0">Course Statistics</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={4} className="text-center mb-3">
                  <div className="fs-3 fw-bold text-primary">
                    {enrolledStudents.length}
                  </div>
                  <div className="text-muted">Enrolled Students</div>
                </Col>
                <Col md={4} className="text-center mb-3">
                  <div className="fs-3 fw-bold text-success">
                    {course.credits}
                  </div>
                  <div className="text-muted">Credit Hours</div>
                </Col>
                <Col md={4} className="text-center mb-3">
                  <div className="fs-3 fw-bold text-warning">
                    {course.semester}
                  </div>
                  <div className="text-muted">Semester</div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          {/* Enrolled Students */}
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-success text-white">
              <h5 className="mb-0">
                Enrolled Students ({enrolledStudents.length})
              </h5>
            </Card.Header>
            <Card.Body>
              {enrolledStudents.length === 0 ? (
                <p className="text-muted text-center">No students enrolled</p>
              ) : (
                <ListGroup variant="flush">
                  {enrolledStudents.map(student => (
                    <ListGroup.Item
                      key={student.id}
                      className="d-flex justify-content-between align-items-center px-0"
                    >
                      <div>
                        <Link
                          to={`/students/${student.id}`}
                          className="text-decoration-none"
                        >
                          {student.name}
                        </Link>
                        <br />
                        <small className="text-muted">{student.id}</small>
                      </div>
                      <Badge bg="primary">GPA: {student.gpa}</Badge>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default CourseDetails;
