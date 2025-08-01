import React, { useState } from 'react';
import { Button, Alert } from 'react-bootstrap';
import axios from 'axios';

const DocumentList = ({ documents, refreshDocuments }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // Format file size to human-readable format
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));
    
    return Math.round(bytes / Math.pow(1024, i), 2) + ' ' + sizes[i];
  };

  // Format date to readable format
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Handle file download
  const handleDownload = async (id, filename) => {
    try {
      setLoading(true);
      
      // Fetch the document as a blob
      const response = await axios.get(`/api/documents/${id}`, {
        responseType: 'blob'
      });
      
      // Create a URL for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]));
      
      // Create a temporary link element
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      
      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      
      // Clean up the URL
      window.URL.revokeObjectURL(url);
      
      setMessage({
        type: 'success',
        text: `Downloaded ${filename} successfully`
      });
    } catch (error) {
      console.error('Error downloading document:', error);
      setMessage({
        type: 'danger',
        text: 'Error downloading document'
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle file deletion
  const handleDelete = async (id, filename) => {
    if (window.confirm(`Are you sure you want to delete ${filename}?`)) {
      try {
        setLoading(true);
        
        await axios.delete(`/api/documents/${id}`);
        
        setMessage({
          type: 'success',
          text: `Deleted ${filename} successfully`
        });
        
        // Refresh document list
        refreshDocuments();
      } catch (error) {
        console.error('Error deleting document:', error);
        setMessage({
          type: 'danger',
          text: 'Error deleting document'
        });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="documents-container">
      {message && (
        <Alert 
          variant={message.type} 
          onClose={() => setMessage(null)} 
          dismissible
          className="mb-3"
        >
          <div className="d-flex align-items-center">
            {message.type === 'success' && <i className="fas fa-check-circle me-2"></i>}
            {message.type === 'danger' && <i className="fas fa-exclamation-circle me-2"></i>}
            {message.text}
          </div>
        </Alert>
      )}
      
      <div className="documents-header d-flex align-items-center mb-4">
        <div className="me-2">
          <i className="fas fa-folder text-primary document-header-icon"></i>
        </div>
        <h5 className="mb-0 fw-bold">Your Documents</h5>
        <Button 
          variant="link" 
          className="ms-auto p-0 btn-refresh text-primary" 
          onClick={refreshDocuments} 
          disabled={loading}
          title="Refresh document list"
        >
          <i className="fas fa-sync-alt"></i>
          <span className="ms-1">Refresh</span>
        </Button>
      </div>
      
      {documents.length === 0 ? (
        <div className="empty-state text-center py-5">
          <div className="empty-state-icon mb-3">
            <i className="fas fa-folder-open"></i>
          </div>
          <h4>No Documents Yet</h4>
          <p className="text-muted">
            Use the upload form to add your medical documents
          </p>
        </div>
      ) : (
        <div className="document-list">
          <div className="document-list-header">
            <div className="row align-items-center py-2">
              <div className="col-1 text-center">#</div>
              <div className="col-4">Document</div>
              <div className="col-2 d-none d-md-block">Size</div>
              <div className="col-3 d-none d-md-block">Uploaded</div>
              <div className="col-7 col-md-2 text-end">Actions</div>
            </div>
          </div>
          
          <div className="document-list-body">
            {documents.map((doc, index) => (
              <div key={doc._id} className="document-item">
                <div className="row align-items-center py-3">
                  <div className="col-1 text-center">{index + 1}</div>
                  <div className="col-4">
                    <div className="d-flex align-items-center">
                      <div className="document-icon-wrapper">
                        <div className="document-icon">
                          <i className="fas fa-file-pdf"></i>
                        </div>
                      </div>
                      <div className="ms-3">
                        <div className="document-name">{doc.filename}</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 d-none d-md-block">{formatFileSize(doc.filesize)}</div>
                  <div className="col-3 d-none d-md-block">{formatDate(doc.created_at)}</div>
                  <div className="col-7 col-md-2 text-end">
                    <div className="action-buttons-container">
                      <Button
                        variant="primary"
                        className="btn-download"
                        onClick={() => handleDownload(doc._id, doc.filename)}
                        disabled={loading}
                      >
                        <i className="fas fa-download me-2"></i>
                        Download
                      </Button>
                      <Button
                        variant="danger"
                        className="btn-delete mt-2"
                        onClick={() => handleDelete(doc._id, doc.filename)}
                        disabled={loading}
                      >
                        <i className="fas fa-trash-alt me-2"></i>
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="document-list-footer mt-3">
            <div className="document-count">
              <i className="fas fa-file-medical me-1"></i> {documents.length} Document{documents.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentList;
