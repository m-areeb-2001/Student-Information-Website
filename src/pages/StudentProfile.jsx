import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, ListGroup } from 'react-bootstrap';
import studentsData from '../data/students.json';
import coursesData from '../data/courses.json';
import achievementsData from '../data/achievements.json';

function StudentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = studentsData.find(s => s.id === id);

  if (!student) {
    return (
      <Container className="py-5 text-center">
        <h2>Student not found</h2>
        <Button onClick={() => navigate('/students')} className="mt-3">
          Back to Students Directory
        </Button>
      </Container>
    );
  }

  // Get enrolled courses details
  const enrolledCourses = coursesData.filter(course =>
    student.enrolledCourses.includes(course.code)
  );

  // Get achievements details
  const achievements = achievementsData.filter(achievement =>
    student.achievements.includes(achievement.id)
  );

  // Group achievements by category
  const achievementsByCategory = achievements.reduce((acc, achievement) => {
    if (!acc[achievement.category]) {
      acc[achievement.category] = [];
    }
    acc[achievement.category].push(achievement);
    return acc;
  }, {});

  return (
    <Container className="py-5">
      <Button variant="outline-secondary" onClick={() => navigate('/students')} className="mb-4">
        ← Back to Students Directory
      </Button>

      <Row>
        <Col md={4}>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Body className="text-center p-4">
              <img
                src={student.photo}
                alt={student.name}
                className="student-photo mb-3"
              />
              <h2 className="mb-2">{student.name}</h2>
              <p className="text-muted mb-3">Student ID: {student.id}</p>
              <div className="gpa-badge mb-3">
                GPA: {student.gpa}
              </div>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">Contact Information</h5>
            </Card.Header>
            <Card.Body>
              <p><strong>Email:</strong><br />{student.email}</p>
              <p><strong>Phone:</strong><br />{student.phone}</p>
              <p><strong>Department:</strong><br />{student.department}</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          {/* Enrolled Courses */}
          <Card className="border-0 shadow-sm mb-4">
            <Card.Header className="bg-success text-white">
              <h5 className="mb-0">Enrolled Courses ({enrolledCourses.length})</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                {enrolledCourses.map(course => (
                  <Col md={6} key={course.code} className="mb-3">
                    <Card className="h-100">
                      <Card.Body>
                        <Card.Title className="h6">{course.code}: {course.title}</Card.Title>
                        <Card.Text className="text-muted small mb-2">
                          Instructor: {course.instructor}
                        </Card.Text>
                        <Card.Text className="small mb-2">
                          <Badge bg="info">{course.credits} Credits</Badge>
                        </Card.Text>
                        <Link to={`/courses/${course.code}`}>
                          <Button variant="outline-primary" size="sm">
                            View Course Details →
                          </Button>
                        </Link>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>

          {/* Achievements */}
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-warning text-dark">
              <h5 className="mb-0">Achievements ({achievements.length})</h5>
            </Card.Header>
            <Card.Body>
              {Object.entries(achievementsByCategory).map(([category, categoryAchievements]) => (
                <div key={category} className="mb-4">
                  <h6 className="text-muted mb-3">
                    <Badge bg="secondary">{category}</Badge>
                  </h6>
                  <Row>
                    {categoryAchievements.map(achievement => (
                      <Col md={6} key={achievement.id} className="mb-3">
                        <Card className="achievement-card h-100">
                          <Card.Body className="text-center">
                            <div className="achievement-icon">{achievement.icon}</div>
                            <Card.Title className="h6">{achievement.title}</Card.Title>
                            <Card.Text className="text-muted small">
                              {achievement.description}
                            </Card.Text>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default StudentProfile;
