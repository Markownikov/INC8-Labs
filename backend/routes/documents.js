const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { 
  uploadDocument, 
  getDocuments, 
  downloadDocument, 
  deleteDocument 
} = require('../controllers/documentController');

// Set up storage for uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Create unique filename with timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const extension = path.extname(file.originalname);
    const filename = file.originalname.replace(extension, '') + '-' + uniqueSuffix + extension;
    cb(null, filename);
  }
});

// Create multer instance with file filter for PDFs only
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    // Accept only PDF files
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'), false);
    }
  }
});

// Routes
router.post('/upload', upload.single('file'), uploadDocument);
router.get('/', getDocuments);
router.get('/:id', downloadDocument);
router.delete('/:id', deleteDocument);

module.exports = router;
