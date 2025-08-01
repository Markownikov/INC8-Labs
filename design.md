# Patient Portal Design Document

## 1. Tech Stack Choices

### Q1. What frontend framework did you use and why? (React, Vue, etc.)
I chose **React** for the frontend because:
- It has a robust ecosystem with plenty of libraries for file handling
- It's component-based architecture makes UI development more modular and maintainable
- Virtual DOM implementation improves performance for dynamic content like file lists
- Widespread adoption means better community support and documentation

### Q2. What backend framework did you choose and why? (Express, Flask, Django, etc.)
I chose **Express.js (Node.js)** for the backend because:
- JavaScript on both ends allows for code reuse and consistent data handling
- Express is lightweight and perfect for building RESTful APIs
- Excellent middleware ecosystem for handling file uploads (multer)
- Non-blocking I/O is ideal for file operations

### Q3. What database did you choose and why? (SQLite vs PostgreSQL vs others)
I chose **MongoDB** for the database because:
- Document-oriented structure is perfect for storing file metadata
- Schemaless design allows flexibility for future additions to document metadata
- Easy integration with Node.js through Mongoose
- Good performance for read-heavy operations (viewing documents)

### Q4. If you were to support 1,000 users, what changes would you consider?
To support 1,000 users, I would consider:
- Moving file storage to a cloud service like AWS S3 or Google Cloud Storage
- Implementing proper authentication and authorization systems
- Adding caching layers (Redis) for frequently accessed documents
- Implementing rate limiting to prevent API abuse
- Setting up database indexing for faster document queries
- Adding monitoring and logging for system performance
- Implementing pagination for document listings

## 2. Architecture Overview

**Flow between components:**

1. **User → Frontend**: User interacts with React UI to upload/view/download/delete documents
2. **Frontend → Backend**: React app makes API calls to Express backend
3. **Backend → Database**: Express queries MongoDB for document metadata
4. **Backend → File Storage**: Express reads/writes files to local uploads folder
5. **Backend → Frontend**: Express returns data/status to React
6. **Frontend → User**: React renders updated UI based on response

## 3. API Specification

### Upload a PDF
- **URL**: `/api/documents/upload`
- **Method**: `POST`
- **Request**: Form data with PDF file
- **Response**:
  ```json
  {
    "success": true,
    "document": {
      "_id": "60d21b4667d0d8992e610c85",
      "filename": "blood_test_results.pdf",
      "filepath": "/uploads/blood_test_results-1624356678.pdf",
      "filesize": 245786,
      "created_at": "2025-08-01T10:15:23.456Z"
    }
  }
  ```
- **Description**: Uploads a PDF document and stores metadata in the database

### List all documents
- **URL**: `/api/documents`
- **Method**: `GET`
- **Response**:
  ```json
  {
    "success": true,
    "documents": [
      {
        "_id": "60d21b4667d0d8992e610c85",
        "filename": "blood_test_results.pdf",
        "filepath": "/uploads/blood_test_results-1624356678.pdf",
        "filesize": 245786,
        "created_at": "2025-08-01T10:15:23.456Z"
      },
      {
        "_id": "60d21c1267d0d8992e610c86",
        "filename": "prescription.pdf",
        "filepath": "/uploads/prescription-1624356890.pdf",
        "filesize": 125435,
        "created_at": "2025-08-01T10:28:10.123Z"
      }
    ]
  }
  ```
- **Description**: Returns a list of all uploaded documents

### Download a file
- **URL**: `/api/documents/:id`
- **Method**: `GET`
- **Response**: PDF file stream
- **Description**: Streams the requested PDF file for download

### Delete a file
- **URL**: `/api/documents/:id`
- **Method**: `DELETE`
- **Response**:
  ```json
  {
    "success": true,
    "message": "Document deleted successfully"
  }
  ```
- **Description**: Deletes a document from both storage and database

## 4. Data Flow Description

### Q5. Describe the step-by-step process of what happens when a file is uploaded and when it is downloaded.

#### File Upload Process:
1. User selects a PDF file via the React UI form
2. Frontend validates file type (PDF only) and size
3. Frontend sends the file as form data to `/api/documents/upload` endpoint
4. Backend middleware (multer) processes and saves the file to the `uploads/` directory
5. Backend creates a unique filename to avoid conflicts
6. Backend extracts metadata (filename, path, size) and creates a document record in MongoDB
7. Backend sends success response with document metadata to frontend
8. Frontend updates the UI to show the newly uploaded file in the list

#### File Download Process:
1. User clicks the download button for a specific document in the UI
2. Frontend sends a GET request to `/api/documents/:id` endpoint with the document ID
3. Backend queries MongoDB to find the document metadata using the ID
4. Backend locates the physical file in the `uploads/` directory using the filepath
5. Backend sets appropriate headers for file download
6. Backend streams the file directly to the client
7. Browser receives the file stream and prompts the user to save or open the PDF

## 5. Assumptions

### Q6. What assumptions did you make while building this? (e.g., file size limits, authentication, concurrency)

- **File size limit**: Maximum 10MB per PDF file
- **File type**: Only PDF files are accepted
- **Single user**: No authentication implemented as per requirements
- **Local usage**: Application is designed to run locally, not in production
- **Data persistence**: MongoDB will be running locally or using the provided MongoDB Atlas URI
- **Storage**: Files are stored locally in the `uploads/` directory
- **Concurrency**: Basic file operations without specific locking mechanisms
- **Unique filenames**: System generates unique filenames to avoid conflicts
- **Error handling**: Basic error handling for common scenarios
- **No pagination**: Document listing shows all files (assumes reasonable number of files)
