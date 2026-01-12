import { Container, Row, Col, Card } from 'react-bootstrap';

function About() {
  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3">About This Portal</h1>
        <p className="lead text-muted">
          Student Information Management System
        </p>
      </div>

      <Row>
        <Col md={8} className="mx-auto">
          <Card className="border-0 shadow-sm mb-4">
            <Card.Body className="p-4">
              <h3 className="mb-4">Project Overview</h3>
              <p>
                This Student Information Management Website is a modern, cloud-based portal 
                designed to showcase student profiles, course information, and academic 
                achievements in an organized and visually appealing manner.
              </p>
              <p>
                Built with React and Bootstrap 5, this platform provides a responsive 
                experience across all devices - from mobile phones to desktop computers.
              </p>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm mb-4">
            <Card.Body className="p-4">
              <h3 className="mb-4">Features</h3>
              <Row>
                <Col md={6}>
                  <ul>
                    <li>Student Directory with Search</li>
                    <li>Detailed Student Profiles</li>
                    <li>Course Catalog</li>
                    <li>Course Details Pages</li>
                  </ul>
                </Col>
                <Col md={6}>
                  <ul>
                    <li>Achievements Gallery</li>
                    <li>Responsive Design</li>
                    <li>Cloud-Based Hosting</li>
                    <li>Public Access (No Login Required)</li>
                  </ul>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm mb-4">
            <Card.Body className="p-4">
              <h3 className="mb-4">Technologies Used</h3>
              <Row>
                <Col md={6} className="mb-3">
                  <strong>Frontend:</strong>
                  <ul>
                    <li>React 18</li>
                    <li>React Router DOM</li>
                    <li>Bootstrap 5</li>
                    <li>React Bootstrap</li>
                  </ul>
                </Col>
                <Col md={6} className="mb-3">
                  <strong>Tools & Deployment:</strong>
                  <ul>
                    <li>Vite (Build Tool)</li>
                    <li>Vercel (Cloud Hosting)</li>
                    <li>Git & GitHub</li>
                    <li>JSON (Data Storage)</li>
                  </ul>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm">
            <Card.Body className="p-4">
              <h3 className="mb-4">Project Team</h3>
              <p>
                This project is developed by students of the Information Science Department 
                at Sir Syed University of Engineering and Technology (SSUET).
              </p>
              <p className="mb-0">
                <strong>Group Members:</strong><br />
                Sameer Hassan (005)<br />
                Esha Asim (018)<br />
                Umama Amjad (042)<br />
                Mohammad Muddassir Mansoori (038)
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default About;
