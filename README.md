# Patient Document Portal

A healthcare platform that allows patients to upload and manage their medical documents (PDFs). Users can upload, view, download, and delete their medical documents through a clean web interface.

## Project Overview

This full-stack application includes:

- **Frontend**: React-based UI for document management
- **Backend**: Express.js API with MongoDB for metadata storage
- **File Storage**: Local file storage in the uploads directory

## Features

- Upload PDF medical documents
- View a list of all uploaded documents
- Download documents as needed
- Delete documents when no longer required
- Form validation for PDF files

## Tech Stack

- **Frontend**: React, React Bootstrap, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **File Handling**: Multer

## How to Run Locally

### Prerequisites

- Node.js (v14+ recommended)
- MongoDB (local instance or connection to MongoDB Atlas)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a .env file with the following content:
```
PORT=5000
MONGODB_URI=mongodb+srv://id:password@cluster0.tgm0x.mongodb.net/Patient_Portal?retryWrites=true&w=majority&appName=Cluster0
```

4. Start the server:
```bash
npm start
```

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and visit `http://localhost:3000`

## API Examples

### Upload a Document

```bash
curl -X POST http://localhost:5000/api/documents/upload \
  -F "file=@/path/to/your/document.pdf"
```

### List All Documents

```bash
curl -X GET http://localhost:5000/api/documents
```

### Download a Document

```bash
curl -X GET http://localhost:5000/api/documents/60d21b4667d0d8992e610c85 --output downloaded_document.pdf
```

### Delete a Document

```bash
curl -X DELETE http://localhost:5000/api/documents/60d21b4667d0d8992e610c85
```

## Project Structure

```
patient-portal/
├── frontend/              # React application
│   ├── public/
│   └── src/
│       ├── components/    # UI components
│       ├── App.js         # Main application component
│       └── index.js       # Entry point
├── backend/               # Express API server
│   ├── config/            # Configuration files
│   ├── controllers/       # Request handlers
│   ├── models/            # Data models
│   ├── routes/            # API routes
│   ├── uploads/           # Document storage directory
│   └── server.js          # Server entry point
└── design.md              # Design documentation
```
