const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/enrollmentController');

/**
 * Enrollment Routes
 * Base URL: /api/enrollments
 */

// Enroll user in a course
router.post('/', enrollmentController.enrollCourse);

// Get user enrollments
router.get('/user/:userId', enrollmentController.getUserEnrollments);

// Get enrollment by ID
router.get('/:enrollmentId', enrollmentController.getEnrollmentById);

// Update course progress
router.put('/:enrollmentId/progress', enrollmentController.updateProgress);

// Complete course and issue certificate
router.post('/:enrollmentId/complete', enrollmentController.completeCourse);

// Unenroll from course
router.delete('/:enrollmentId', enrollmentController.unenrollCourse);

// Get all enrollments (admin)
router.get('/', enrollmentController.getAllEnrollments);

module.exports = router;
