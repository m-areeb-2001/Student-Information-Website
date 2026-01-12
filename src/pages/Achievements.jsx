import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Badge } from 'react-bootstrap';
import achievementsData from '../data/achievements.json';
import studentsData from '../data/students.json';

function Achievements() {
  const navigate = useNavigate();
  const [achievements, setAchievements] = useState(achievementsData);
  const [filterCategory, setFilterCategory] = useState('');

  const handleFilterChange = (e) => {
    const category = e.target.value;
    setFilterCategory(category);
    
    if (category) {
      setAchievements(achievementsData.filter(achievement => achievement.category === category));
    } else {
      setAchievements(achievementsData);
    }
  };

  const categories = [...new Set(achievementsData.map(a => a.category))];

  const getStudentNames = (studentIds) => {
    return studentIds
      .map(id => studentsData.find(s => s.id === id))
      .filter(Boolean)
      .map(s => s.name);
  };

  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold mb-3">Achievements Gallery</h1>
        <p className="lead text-muted">
          Celebrating student achievements across various categories
        </p>
      </div>

      {/* Filter */}
      <Row className="mb-4">
        <Col md={4}>
          <Form.Select
            size="lg"
            value={filterCategory}
            onChange={handleFilterChange}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </Form.Select>
        </Col>
        <Col md={8} className="text-md-end">
          <p className="text-muted pt-2">
            Showing <strong>{achievements.length}</strong> achievement{achievements.length !== 1 ? 's' : ''}
          </p>
        </Col>
      </Row>

      {/* Group by Category */}
      {filterCategory ? (
        <Row>
          {achievements.map(achievement => (
            <Col md={6} lg={4} key={achievement.id} className="mb-4">
              <Card className="achievement-card border-0 shadow-sm h-100">
                <Card.Body className="text-center p-4">
                  <div className="achievement-icon">{achievement.icon}</div>
                  <Badge bg="secondary" className="category-badge">
                    {achievement.category}
                  </Badge>
                  <Card.Title className="h5 mb-3">{achievement.title}</Card.Title>
                  <Card.Text className="text-muted mb-3">
                    {achievement.description}
                  </Card.Text>
                  <Card.Text className="small">
                    <strong>Achieved by:</strong> {achievement.students.length} student{achievement.students.length !== 1 ? 's' : ''}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        categories.map(category => {
          const categoryAchievements = achievementsData.filter(
            a => a.category === category
          );
          
          return (
            <div key={category} className="mb-5">
              <h3 className="mb-4">
                <Badge bg="primary" className="px-3 py-2">
                  {category}
                </Badge>
              </h3>
              <Row>
                {categoryAchievements.map(achievement => (
                  <Col md={6} lg={4} key={achievement.id} className="mb-4">
                    <Card className="achievement-card border-0 shadow-sm h-100">
                      <Card.Body className="text-center p-4">
                        <div className="achievement-icon">{achievement.icon}</div>
                        <Card.Title className="h5 mb-3">{achievement.title}</Card.Title>
                        <Card.Text className="text-muted mb-3">
                          {achievement.description}
                        </Card.Text>
                        <Card.Text className="small text-muted">
                          <strong>Achieved by:</strong> {achievement.students.length} student{achievement.students.length !== 1 ? 's' : ''}
                        </Card.Text>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          );
        })
      )}
    </Container>
  );
}

export default Achievements;
