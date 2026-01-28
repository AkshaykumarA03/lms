const express = require('express');
const router = express.Router();
const certificateController = require('../controllers/certificateController');

/**
 * Certificate Routes
 * Base URL: /api/certificates
 */

// Generate certificate for course completion
router.post('/generate', certificateController.generateCertificate);

// Get all user certificates
router.get('/user/:userId', certificateController.getUserCertificates);

// Get certificate by ID
router.get('/:certificateId', certificateController.getCertificateById);

// Verify certificate by verification code
router.get('/verify/:verificationCode', certificateController.verifyCertificate);

// Download certificate as PDF
router.get('/:certificateId/download', certificateController.downloadCertificate);

// Delete certificate (admin)
router.delete('/:certificateId', certificateController.deleteCertificate);

// Get all certificates (admin)
router.get('/', certificateController.getAllCertificates);

module.exports = router;
