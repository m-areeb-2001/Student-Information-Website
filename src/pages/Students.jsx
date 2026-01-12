import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Container, Row, Col, Card, Form, InputGroup, Button } from 'react-bootstrap';
import studentsData from '../data/students.json';

function Students() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [students, setStudents] = useState(studentsData);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [filterDepartment, setFilterDepartment] = useState('');

  useEffect(() => {
    let filtered = studentsData;

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        student =>
          student.name.toLowerCase().includes(query) ||
          student.id.toLowerCase().includes(query) ||
          student.department.toLowerCase().includes(query) ||
          student.email.toLowerCase().includes(query)
      );
    }

    // Department filter
    if (filterDepartment) {
      filtered = filtered.filter(student => student.department === filterDepartment);
    }

    setStudents(filtered);
  }, [searchQuery, filterDepartment]);

  const departments = [...new Set(studentsData.map(s => s.department))];

  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold mb-3">Students Directory</h1>
        <p className="lead text-muted">
          Browse through all registered students and their profiles
        </p>
      </div>

      {/* Search and Filter */}
      <Row className="mb-4">
        <Col md={8}>
          <InputGroup size="lg">
            <Form.Control
              type="text"
              placeholder="Search by name, ID, department, or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button variant="outline-secondary">🔍</Button>
          </InputGroup>
        </Col>
        <Col md={4}>
          <Form.Select
            size="lg"
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {/* Results Count */}
      <div className="mb-3">
        <p className="text-muted">
          Showing <strong>{students.length}</strong> student{students.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Student Cards */}
      {students.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No students found</h4>
          <p className="text-muted">Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <Row>
          {students.map(student => (
            <Col md={6} lg={4} key={student.id} className="mb-4">
              <Card className="student-card border-0 shadow-sm h-100">
                <Card.Body className="text-center p-4">
                  <img
                    src={student.photo}
                    alt={student.name}
                    className="student-photo mb-3"
                    style={{ width: '120px', height: '120px' }}
                  />
                  <Card.Title className="h5">{student.name}</Card.Title>
                  <Card.Text className="text-muted mb-2">
                    <strong>ID:</strong> {student.id}
                  </Card.Text>
                  <Card.Text className="text-muted mb-2">
                    <strong>Department:</strong> {student.department}
                  </Card.Text>
                  <Card.Text className="mb-3">
                    <span className="badge bg-success">GPA: {student.gpa}</span>
                  </Card.Text>
                  <Button
                    variant="primary"
                    onClick={() => navigate(`/students/${student.id}`)}
                    className="w-100"
                  >
                    View Profile
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default Students;
