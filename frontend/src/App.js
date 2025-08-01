import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Alert, Navbar, Nav, Spinner } from 'react-bootstrap';
import axios from 'axios';
import DocumentUpload from './components/DocumentUpload';
import DocumentList from './components/DocumentList';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all documents
  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/documents');
      setDocuments(response.data.documents);
      setError(null);
    } catch (error) {
      console.error('Error fetching documents:', error);
      setError('Failed to load documents. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Load documents on component mount
  useEffect(() => {
    fetchDocuments();
  }, []);

  return (
    <div className="app-container">
      {/* Header/Navbar */}
      <Navbar bg="primary" variant="dark" expand="lg" className="navbar-custom">
        <Container>
          <Navbar.Brand href="#home">
            <i className="fas fa-file-medical me-2"></i>
            Patient Document Portal
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home" active>Documents</Nav.Link>
              <Nav.Link href="#help">Help</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content */}
      <div className="main-content py-5">
        <Container>
          <Row className="mb-4">
            <Col>
              <div className="page-header">
                <h1 className="text-primary">Medical Documents</h1>
                <p className="text-muted lead">
                  Securely manage your medical PDFs in one place
                </p>
              </div>
            </Col>
          </Row>
          
          {error && (
            <Row className="mb-4">
              <Col>
                <Alert variant="danger">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  {error}
                </Alert>
              </Col>
            </Row>
          )}
          
          <Row>
            {/* Left column - Upload form */}
            <Col lg={4} md={5}>
              <Card className="shadow-sm mb-4 border-0 rounded-3">
                <Card.Header className="bg-primary text-white border-0">
                  <h5 className="mb-0">
                    <i className="fas fa-cloud-upload-alt me-2"></i>
                    Upload Document
                  </h5>
                </Card.Header>
                <Card.Body className="p-4">
                  <DocumentUpload refreshDocuments={fetchDocuments} />
                </Card.Body>
              </Card>
              
              {/* Help Card */}
              <Card className="shadow-sm info-card border-0 rounded-3">
                <Card.Body className="p-4">
                  <h5 className="text-primary mb-3">
                    <i className="fas fa-info-circle me-2"></i>
                    About This Portal
                  </h5>
                  <p className="mb-4">
                    This secure platform allows you to store and manage your medical
                    documents in one place. Upload prescriptions, test results,
                    or referral notes for easy access anytime.
                  </p>
                  <div className="supported-docs p-3 bg-light rounded">
                    <h6 className="mb-3 fw-bold">Supported Documents:</h6>
                    <div className="doc-type-list">
                      <div className="doc-type-item mb-2">
                        <i className="fas fa-file-medical text-danger me-2"></i>
                        Medical prescriptions
                      </div>
                      <div className="doc-type-item mb-2">
                        <i className="fas fa-file-medical text-primary me-2"></i>
                        Laboratory test results
                      </div>
                      <div className="doc-type-item mb-2">
                        <i className="fas fa-file-medical text-success me-2"></i>
                        Medical reports
                      </div>
                      <div className="doc-type-item">
                        <i className="fas fa-file-medical text-warning me-2"></i>
                        Referral letters
                      </div>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            
            {/* Right column - Document list */}
            <Col lg={8} md={7}>
              <Card className="shadow-sm border-0 rounded-3">
                <Card.Body className="p-4">
                  {loading ? (
                    <div className="text-center my-5">
                      <Spinner animation="border" variant="primary" />
                      <p className="mt-3">Loading documents...</p>
                    </div>
                  ) : (
                    <DocumentList 
                      documents={documents} 
                      refreshDocuments={fetchDocuments}
                    />
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
      
      {/* Footer */}
      <footer className="footer mt-auto py-3 bg-light">
        <Container>
          <Row>
            <Col md={6}>
              <p className="mb-0">
                <strong>Patient Document Portal</strong> &copy; {new Date().getFullYear()}
              </p>
            </Col>
            <Col md={6} className="text-md-end">
              <p className="mb-0 text-muted">
                Secure &middot; Private &middot; Accessible
              </p>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
}

export default App;
