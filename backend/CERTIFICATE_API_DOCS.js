/**
 * LMS BACKEND API DOCUMENTATION
 * Version 1.0.0
 * Updated: January 19, 2026
 * 
 * This document describes all available API endpoints for the EduHub LMS system.
 */

// ========================================
// BASE URL
// ========================================
// http://localhost:5000/api

// ========================================
// CERTIFICATES API
// ========================================

/**
 * 1. GENERATE CERTIFICATE FOR COURSE COMPLETION
 * 
 * Endpoint: POST /api/certificates/generate
 * Auth: Required (User must be logged in)
 * 
 * Description:
 * Generates and issues a certificate when a user completes a course.
 * Requires minimum 70% completion percentage.
 * 
 * Request Body:
 * {
 *   "userId": "user_id_here",
 *   "courseId": "course_id_here",
 *   "completionPercentage": 95,
 *   "grade": "A"
 * }
 * 
 * Response (201 Created):
 * {
 *   "success": true,
 *   "message": "Certificate generated successfully",
 *   "certificate": {
 *     "_id": "cert_id",
 *     "certificateId": "CERT-1234567890-abc123",
 *     "studentName": "John Doe",
 *     "courseName": "Web Development",
 *     "issuedDate": "2026-01-19T10:30:00Z",
 *     "validUntil": "2028-01-19T10:30:00Z",
 *     "completionPercentage": 95,
 *     "grade": "A",
 *     "verificationCode": "VERIFY123",
 *     "issueStatus": "issued"
 *   }
 * }
 * 
 * Error Response (400):
 * {
 *   "success": false,
 *   "message": "Minimum 70% completion required to issue certificate"
 * }
 */

/**
 * 2. GET USER CERTIFICATES
 * 
 * Endpoint: GET /api/certificates/user/:userId
 * Auth: Required
 * 
 * Description:
 * Retrieves all certificates issued to a specific user.
 * Sorted by issued date (newest first).
 * 
 * URL Parameters:
 * - userId: ID of the user
 * 
 * Example: GET /api/certificates/user/user123
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "count": 2,
 *   "certificates": [
 *     {
 *       "_id": "cert_1",
 *       "certificateId": "CERT-1234567890-abc123",
 *       "courseName": "Web Development",
 *       "studentName": "John Doe",
 *       "issuedDate": "2026-01-19T10:30:00Z",
 *       "validUntil": "2028-01-19T10:30:00Z",
 *       "completionPercentage": 95,
 *       "grade": "A",
 *       "verificationCode": "VERIFY123",
 *       "issueStatus": "issued"
 *     },
 *     ...
 *   ]
 * }
 */

/**
 * 3. GET CERTIFICATE BY ID
 * 
 * Endpoint: GET /api/certificates/:certificateId
 * Auth: Required
 * 
 * Description:
 * Retrieves detailed information about a specific certificate.
 * 
 * URL Parameters:
 * - certificateId: ID of the certificate
 * 
 * Example: GET /api/certificates/cert123
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "certificate": {
 *     "_id": "cert_id",
 *     "certificateId": "CERT-1234567890-abc123",
 *     "studentName": "John Doe",
 *     "courseName": "Web Development",
 *     "instructorName": "Jane Smith",
 *     "issuedDate": "2026-01-19T10:30:00Z",
 *     "validUntil": "2028-01-19T10:30:00Z",
 *     "courseDuration": "4 weeks",
 *     "completionPercentage": 95,
 *     "grade": "A",
 *     "courseLevel": "Intermediate",
 *     "verificationCode": "VERIFY123",
 *     "issueStatus": "issued",
 *     "course": { ... },
 *     "user": { ... }
 *   }
 * }
 */

/**
 * 4. VERIFY CERTIFICATE BY VERIFICATION CODE
 * 
 * Endpoint: GET /api/certificates/verify/:verificationCode
 * Auth: Not Required
 * 
 * Description:
 * Verifies the authenticity of a certificate using its verification code.
 * Anyone can verify a certificate (useful for employers/third parties).
 * Checks if certificate is still valid (not expired).
 * 
 * URL Parameters:
 * - verificationCode: Unique verification code (8 characters)
 * 
 * Example: GET /api/certificates/verify/VERIFY123
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "verified": true,
 *   "message": "Certificate verified successfully",
 *   "certificate": {
 *     "certificateId": "CERT-1234567890-abc123",
 *     "studentName": "John Doe",
 *     "courseName": "Web Development",
 *     "issuedDate": "2026-01-19T10:30:00Z",
 *     "validUntil": "2028-01-19T10:30:00Z",
 *     "completionPercentage": 95,
 *     "grade": "A",
 *     "courseLevel": "Intermediate",
 *     "issueStatus": "issued",
 *     "isCurrentlyValid": true
 *   }
 * }
 * 
 * Error Response (404):
 * {
 *   "success": false,
 *   "message": "Certificate verification failed - Invalid code",
 *   "verified": false
 * }
 */

/**
 * 5. DOWNLOAD CERTIFICATE AS PDF
 * 
 * Endpoint: GET /api/certificates/:certificateId/download
 * Auth: Required
 * 
 * Description:
 * Generates certificate HTML data for PDF download.
 * Includes formatted certificate with all details.
 * 
 * URL Parameters:
 * - certificateId: ID of the certificate
 * 
 * Example: GET /api/certificates/cert123/download
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "message": "Certificate ready for download",
 *   "certificateData": {
 *     "certificateId": "CERT-1234567890-abc123",
 *     "html": "<html>... certificate HTML ...</html>",
 *     "fileName": "CERT-1234567890-abc123.pdf"
 *   }
 * }
 */

/**
 * 6. DELETE CERTIFICATE (ADMIN ONLY)
 * 
 * Endpoint: DELETE /api/certificates/:certificateId
 * Auth: Required (Admin only)
 * 
 * Description:
 * Deletes a certificate from the system.
 * Admin function only.
 * 
 * URL Parameters:
 * - certificateId: ID of the certificate to delete
 * 
 * Example: DELETE /api/certificates/cert123
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "message": "Certificate deleted successfully"
 * }
 */

/**
 * 7. GET ALL CERTIFICATES (ADMIN ONLY)
 * 
 * Endpoint: GET /api/certificates
 * Auth: Required (Admin only)
 * 
 * Description:
 * Retrieves all certificates in the system with pagination.
 * Admin function only.
 * 
 * Query Parameters:
 * - status: Filter by issue status (pending, issued, verified)
 * - page: Page number (default: 1)
 * - limit: Results per page (default: 10)
 * 
 * Example: GET /api/certificates?status=issued&page=1&limit=10
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "total": 45,
 *   "pages": 5,
 *   "currentPage": 1,
 *   "certificates": [
 *     { ... certificate objects ... },
 *     ...
 *   ]
 * }
 */

// ========================================
// ENROLLMENTS API
// ========================================

/**
 * 1. ENROLL USER IN COURSE
 * 
 * Endpoint: POST /api/enrollments
 * Auth: Required
 * 
 * Description:
 * Enrolls a user in a course.
 * User cannot enroll twice in the same course.
 * 
 * Request Body:
 * {
 *   "userId": "user_id_here",
 *   "courseId": "course_id_here"
 * }
 * 
 * Response (201 Created):
 * {
 *   "success": true,
 *   "message": "Successfully enrolled in course",
 *   "enrollment": {
 *     "_id": "enrollment_id",
 *     "userId": "user_id",
 *     "courseId": "course_id",
 *     "enrollmentDate": "2026-01-19T10:30:00Z",
 *     "status": "active",
 *     "progress": 0
 *   }
 * }
 * 
 * Error Response (409):
 * {
 *   "success": false,
 *   "message": "User already enrolled in this course"
 * }
 */

/**
 * 2. GET USER ENROLLMENTS
 * 
 * Endpoint: GET /api/enrollments/user/:userId
 * Auth: Required
 * 
 * Description:
 * Retrieves all courses a user is enrolled in.
 * Includes course details and progress information.
 * 
 * URL Parameters:
 * - userId: ID of the user
 * 
 * Example: GET /api/enrollments/user/user123
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "count": 3,
 *   "enrollments": [
 *     {
 *       "_id": "enrollment_id",
 *       "course": {
 *         "_id": "course_id",
 *         "title": "Web Development",
 *         "description": "Learn web development",
 *         "duration": "4 weeks",
 *         "level": "Intermediate"
 *       },
 *       "enrollmentDate": "2026-01-19T10:30:00Z",
 *       "status": "active",
 *       "progress": 45,
 *       "completedAt": null
 *     },
 *     ...
 *   ]
 * }
 */

/**
 * 3. GET ENROLLMENT BY ID
 * 
 * Endpoint: GET /api/enrollments/:enrollmentId
 * Auth: Required
 * 
 * Description:
 * Retrieves detailed information about a specific enrollment.
 * 
 * URL Parameters:
 * - enrollmentId: ID of the enrollment
 * 
 * Example: GET /api/enrollments/enrollment123
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "enrollment": {
 *     "_id": "enrollment_id",
 *     "user": {
 *       "_id": "user_id",
 *       "firstName": "John",
 *       "lastName": "Doe",
 *       "email": "john@example.com"
 *     },
 *     "course": {
 *       "_id": "course_id",
 *       "title": "Web Development",
 *       "description": "Learn web development",
 *       "duration": "4 weeks",
 *       "level": "Intermediate"
 *     },
 *     "enrollmentDate": "2026-01-19T10:30:00Z",
 *     "completedAt": null,
 *     "status": "active",
 *     "progress": 45
 *   }
 * }
 */

/**
 * 4. UPDATE COURSE PROGRESS
 * 
 * Endpoint: PUT /api/enrollments/:enrollmentId/progress
 * Auth: Required
 * 
 * Description:
 * Updates the progress percentage for a course enrollment.
 * Progress must be between 0 and 100.
 * When progress reaches 100%, status automatically changes to "completed".
 * 
 * URL Parameters:
 * - enrollmentId: ID of the enrollment
 * 
 * Request Body:
 * {
 *   "progress": 75
 * }
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "message": "Progress updated successfully",
 *   "enrollment": {
 *     "_id": "enrollment_id",
 *     "course": { ... },
 *     "progress": 75,
 *     "status": "active",
 *     "completedAt": null
 *   }
 * }
 */

/**
 * 5. COMPLETE COURSE AND ISSUE CERTIFICATE
 * 
 * Endpoint: POST /api/enrollments/:enrollmentId/complete
 * Auth: Required
 * 
 * Description:
 * Marks course as completed and automatically generates a certificate.
 * Requires minimum 70% progress to complete.
 * Returns both updated enrollment and newly issued certificate.
 * 
 * URL Parameters:
 * - enrollmentId: ID of the enrollment
 * 
 * Request Body:
 * {
 *   "grade": "A"
 * }
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "message": "Course completed and certificate issued",
 *   "enrollment": {
 *     "_id": "enrollment_id",
 *     "status": "completed",
 *     "completedAt": "2026-01-19T10:30:00Z"
 *   },
 *   "certificate": {
 *     "_id": "cert_id",
 *     "certificateId": "CERT-1234567890-abc123",
 *     "verificationCode": "VERIFY123",
 *     "issuedDate": "2026-01-19T10:30:00Z",
 *     "validUntil": "2028-01-19T10:30:00Z"
 *   }
 * }
 * 
 * Error Response (400):
 * {
 *   "success": false,
 *   "message": "Minimum 70% progress required to complete course"
 * }
 */

/**
 * 6. UNENROLL FROM COURSE
 * 
 * Endpoint: DELETE /api/enrollments/:enrollmentId
 * Auth: Required
 * 
 * Description:
 * Removes a user from a course.
 * User must manually confirm unenrollment.
 * 
 * URL Parameters:
 * - enrollmentId: ID of the enrollment
 * 
 * Example: DELETE /api/enrollments/enrollment123
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "message": "Successfully unenrolled from course"
 * }
 */

/**
 * 7. GET ALL ENROLLMENTS (ADMIN ONLY)
 * 
 * Endpoint: GET /api/enrollments
 * Auth: Required (Admin only)
 * 
 * Description:
 * Retrieves all enrollments in the system with pagination.
 * Admin function only.
 * 
 * Query Parameters:
 * - status: Filter by enrollment status (active, completed)
 * - page: Page number (default: 1)
 * - limit: Results per page (default: 10)
 * 
 * Example: GET /api/enrollments?status=completed&page=1&limit=10
 * 
 * Response (200 OK):
 * {
 *   "success": true,
 *   "total": 120,
 *   "pages": 12,
 *   "currentPage": 1,
 *   "enrollments": [
 *     { ... enrollment objects ... },
 *     ...
 *   ]
 * }
 */

// ========================================
// ERROR RESPONSES
// ========================================

/**
 * Common Error Responses:
 * 
 * 400 Bad Request:
 * {
 *   "success": false,
 *   "message": "Description of what went wrong",
 *   "error": "error details"
 * }
 * 
 * 401 Unauthorized:
 * {
 *   "success": false,
 *   "message": "Authentication required"
 * }
 * 
 * 403 Forbidden:
 * {
 *   "success": false,
 *   "message": "Admin access required"
 * }
 * 
 * 404 Not Found:
 * {
 *   "success": false,
 *   "message": "Resource not found"
 * }
 * 
 * 409 Conflict:
 * {
 *   "success": false,
 *   "message": "Resource already exists"
 * }
 * 
 * 500 Server Error:
 * {
 *   "success": false,
 *   "message": "Server error occurred",
 *   "error": "error details"
 * }
 */

// ========================================
// IMPLEMENTATION EXAMPLES
// ========================================

/**
 * EXAMPLE 1: Complete Course and Generate Certificate
 * 
 * JavaScript/Fetch:
 * 
 * const enrollmentId = 'enrollment_id_here';
 * const grade = 'A';
 * 
 * fetch(`http://localhost:5000/api/enrollments/${enrollmentId}/complete`, {
 *   method: 'POST',
 *   headers: {
 *     'Content-Type': 'application/json',
 *     'Authorization': `Bearer ${authToken}`
 *   },
 *   body: JSON.stringify({ grade })
 * })
 * .then(response => response.json())
 * .then(data => {
 *   if (data.success) {
 *     console.log('Course completed!');
 *     console.log('Certificate ID:', data.certificate.certificateId);
 *     console.log('Verification Code:', data.certificate.verificationCode);
 *   }
 * });
 */

/**
 * EXAMPLE 2: Verify a Certificate
 * 
 * JavaScript/Fetch:
 * 
 * const verificationCode = 'VERIFY123';
 * 
 * fetch(`http://localhost:5000/api/certificates/verify/${verificationCode}`)
 * .then(response => response.json())
 * .then(data => {
 *   if (data.verified) {
 *     console.log('Certificate is valid!');
 *     console.log('Student:', data.certificate.studentName);
 *     console.log('Course:', data.certificate.courseName);
 *     console.log('Grade:', data.certificate.grade);
 *   }
 * });
 * 
 * Note: No authentication required for verification (verification code is unique)
 */

/**
 * EXAMPLE 3: Get User Certificates
 * 
 * JavaScript/Fetch:
 * 
 * const userId = 'user_id_here';
 * 
 * fetch(`http://localhost:5000/api/certificates/user/${userId}`, {
 *   method: 'GET',
 *   headers: {
 *     'Authorization': `Bearer ${authToken}`
 *   }
 * })
 * .then(response => response.json())
 * .then(data => {
 *   if (data.success) {
 *     console.log(`User has ${data.count} certificates`);
 *     data.certificates.forEach(cert => {
 *       console.log(`- ${cert.courseName} (${cert.grade})`);
 *     });
 *   }
 * });
 */

// ========================================
// DATABASE MODELS
// ========================================

/**
 * CERTIFICATE MODEL
 * 
 * {
 *   _id: ObjectId,
 *   certificateId: String (unique, format: CERT-timestamp-random),
 *   userId: ObjectId (ref: User),
 *   courseId: ObjectId (ref: Course),
 *   courseName: String,
 *   studentName: String,
 *   instructorName: String,
 *   issuedDate: Date,
 *   validUntil: Date (default: 2 years from issued),
 *   courseDuration: String,
 *   completionPercentage: Number (0-100),
 *   grade: String (enum: A, B, C, Pass),
 *   courseLevel: String (enum: Beginner, Intermediate, Advanced),
 *   certificateUrl: String (for PDF storage),
 *   verificationCode: String (unique, 8 characters),
 *   issueStatus: String (enum: pending, issued, verified),
 *   createdAt: Date,
 *   updatedAt: Date
 * }
 */

/**
 * ENROLLMENT MODEL
 * 
 * {
 *   _id: ObjectId,
 *   userId: ObjectId (ref: User),
 *   courseId: ObjectId (ref: Course),
 *   enrollmentDate: Date,
 *   completedAt: Date (null if not completed),
 *   status: String (enum: active, completed, dropped),
 *   progress: Number (0-100),
 *   createdAt: Date,
 *   updatedAt: Date
 * }
 */

// ========================================
// SETUP INSTRUCTIONS
// ========================================

/**
 * To use these APIs:
 * 
 * 1. Start the backend server:
 *    npm run dev
 *    Server will run on http://localhost:5000
 * 
 * 2. All endpoints require authentication token in header:
 *    Authorization: Bearer <token>
 * 
 * 3. Certificate verification (GET /certificates/verify/:code) is public
 *    No authentication required
 * 
 * 4. Admin endpoints require admin role in JWT token
 * 
 * 5. Frontend should use these endpoints with proper error handling
 * 
 * 6. Always validate response.success before processing data
 */

// ========================================
// END OF API DOCUMENTATION
// ========================================
