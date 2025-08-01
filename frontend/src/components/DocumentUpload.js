import React, { useState } from 'react';
import { Form, Button, Alert, ProgressBar, Card } from 'react-bootstrap';
import axios from 'axios';

const DocumentUpload = ({ refreshDocuments }) => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    validateAndSetFile(selectedFile);
  };
  
  const validateAndSetFile = (selectedFile) => {
    if (selectedFile) {
      // Check if the file is a PDF
      if (selectedFile.type !== 'application/pdf') {
        setMessage({
          type: 'danger',
          text: 'Only PDF files are allowed'
        });
        setFile(null);
        return;
      }
      
      // Check file size (10MB max)
      if (selectedFile.size > 10 * 1024 * 1024) {
        setMessage({
          type: 'danger',
          text: 'File size should be less than 10MB'
        });
        setFile(null);
        return;
      }
      
      setFile(selectedFile);
      setMessage({
        type: 'info',
        text: `${selectedFile.name} selected and ready for upload`
      });
    }
  };
  
  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };
  
  const handleDragLeave = () => {
    setDragOver(false);
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setMessage({
        type: 'danger',
        text: 'Please select a PDF file to upload'
      });
      return;
    }
    
    try {
      setLoading(true);
      setUploadProgress(0);
      
      const formData = new FormData();
      formData.append('file', file);
      
      await axios.post('/api/documents/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(percentCompleted);
        }
      });
      
      setMessage({
        type: 'success',
        text: 'Document uploaded successfully!'
      });
      
      // Reset form
      setFile(null);
      setUploadProgress(0);
      e.target.reset();
      
      // Refresh document list
      refreshDocuments();
    } catch (error) {
      console.error('Error uploading document:', error);
      
      setMessage({
        type: 'danger',
        text: error.response?.data?.message || 'Error uploading document'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-3">
      {message && (
        <Alert 
          variant={message.type} 
          onClose={() => setMessage(null)} 
          dismissible
          className="mb-3"
        >
          <div className="d-flex align-items-center">
            {message.type === 'danger' && <i className="fas fa-exclamation-circle me-2"></i>}
            {message.type === 'success' && <i className="fas fa-check-circle me-2"></i>}
            {message.type === 'info' && <i className="fas fa-info-circle me-2"></i>}
            {message.text}
          </div>
        </Alert>
      )}
      
      <Form onSubmit={handleSubmit}>
        <div 
          className={`drop-area mb-3 ${dragOver ? 'drag-over' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
              validateAndSetFile(e.dataTransfer.files[0]);
            }
          }}
        >
          <div className="text-center py-4">
            <i className="fas fa-file-pdf text-primary mb-2" style={{ fontSize: '2rem' }}></i>
            <h5>Drag & Drop a PDF here</h5>
            <p className="text-muted mb-3">or</p>
            <Form.Group controlId="formFile">
              <Form.Control 
                type="file" 
                accept="application/pdf"
                onChange={handleFileChange}
                disabled={loading}
                className="d-none"
              />
              <Button 
                variant="outline-primary"
                onClick={() => document.getElementById('formFile').click()}
                disabled={loading}
              >
                Browse Files
              </Button>
            </Form.Group>
          </div>
        </div>
        
        {file && (
          <div className="selected-file mb-3 p-2 border rounded bg-light">
            <div className="d-flex align-items-center">
              <i className="fas fa-file-pdf text-danger me-2"></i>
              <div className="flex-grow-1">
                <div className="fw-bold">{file.name}</div>
                <div className="small text-muted">
                  {(file.size / 1024).toFixed(1)} KB
                </div>
              </div>
              <Button 
                variant="link" 
                className="text-danger p-0" 
                onClick={() => {
                  setFile(null);
                  setMessage(null);
                }}
                disabled={loading}
              >
                <i className="fas fa-times"></i>
              </Button>
            </div>
          </div>
        )}
        
        {loading && (
          <div className="mb-3">
            <div className="d-flex align-items-center mb-2">
              <span className="me-2">Uploading...</span>
              <span className="ms-auto">{uploadProgress}%</span>
            </div>
            <div className="progress">
              <div 
                className="progress-bar progress-bar-striped progress-bar-animated" 
                role="progressbar" 
                style={{ width: `${uploadProgress}%` }}
                aria-valuenow={uploadProgress} 
                aria-valuemin="0" 
                aria-valuemax="100"
              ></div>
            </div>
          </div>
        )}
        
        <div className="d-grid">
          <Button 
            variant="primary" 
            type="submit" 
            size="lg"
            disabled={!file || loading}
            className="upload-btn"
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Uploading...
              </>
            ) : (
              <>
                <i className="fas fa-cloud-upload-alt me-2"></i>
                Upload Document
              </>
            )}
          </Button>
        </div>
        
        <div className="text-muted text-center mt-3">
          <small>
            <i className="fas fa-info-circle me-1"></i>
            Maximum file size: 10MB. Only PDF files are accepted.
          </small>
        </div>
      </Form>
    </div>
  );
};

export default DocumentUpload;
