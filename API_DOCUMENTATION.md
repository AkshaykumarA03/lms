# API Routes Testing Guide

## Base URL
`http://localhost:5000/api`

## Authentication Routes

### Register User
```
POST /auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student"
}
```

### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Current User
```
GET /auth/me
Authorization: Bearer <token>
```

## Courses Routes

### Get All Courses
```
GET /courses
GET /courses?category=web-development&level=beginner
GET /courses?search=javascript
GET /courses?page=1&limit=10
```

### Get Course by ID
```
GET /courses/{courseId}
```

### Create Course (Instructor)
```
POST /courses
Content-Type: application/json
Authorization: Bearer <token>

{
  "title": "Web Development Masterclass",
  "description": "Learn modern web development...",
  "category": "web-development",
  "price": 49.99,
  "level": "beginner",
  "duration": 40,
  "instructor": "instructor_id"
}
```

### Update Course
```
PUT /courses/{courseId}
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description...",
  "price": 59.99
}
```

### Delete Course
```
DELETE /courses/{courseId}
```

## User Routes

### Get All Users
```
GET /users
```

### Get User by ID
```
GET /users/{userId}
```

### Update User Profile
```
PUT /users/{userId}
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "phone": "1234567890",
  "bio": "I am a student...",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "country": "USA",
    "zipCode": "10001"
  }
}
```

### Get User's Enrolled Courses
```
GET /users/{userId}/courses
```

## Enrollment Routes

### Get All Enrollments
```
GET /enrollments
```

### Get Student Enrollments
```
GET /enrollments/student/{studentId}
```

### Enroll in Course
```
POST /enrollments
Content-Type: application/json

{
  "studentId": "student_id",
  "courseId": "course_id"
}
```

### Update Enrollment Progress
```
PUT /enrollments/{enrollmentId}
Content-Type: application/json

{
  "progress": {
    "lessonsCompleted": 5,
    "totalLessons": 10,
    "percentageComplete": 50
  },
  "status": "active"
}
```

### Unenroll Student
```
DELETE /enrollments/{enrollmentId}
```

## Assignment Routes

### Get All Assignments
```
GET /assignments
```

### Get Course Assignments
```
GET /assignments/course/{courseId}
```

### Get Assignment by ID
```
GET /assignments/{assignmentId}
```

### Create Assignment
```
POST /assignments
Content-Type: application/json

{
  "title": "JavaScript Project",
  "description": "Build a todo application...",
  "course": "course_id",
  "dueDate": "2026-02-01T23:59:59Z",
  "totalPoints": 100
}
```

### Submit Assignment
```
POST /assignments/{assignmentId}/submit
Content-Type: application/json

{
  "student": "student_id",
  "fileUrl": "https://example.com/submission.pdf"
}
```

### Grade Submission
```
PUT /assignments/{assignmentId}/grade
Content-Type: application/json

{
  "studentId": "student_id",
  "score": 95,
  "feedback": "Excellent work!"
}
```

## Grade Routes

### Get All Grades
```
GET /grades
```

### Get Student Grades
```
GET /grades/student/{studentId}
```

### Get Course Grades
```
GET /grades/course/{courseId}
```

### Create Grade
```
POST /grades
Content-Type: application/json

{
  "student": "student_id",
  "course": "course_id",
  "score": 95,
  "maxScore": 100,
  "feedback": "Great performance!",
  "gradedBy": "instructor_id"
}
```

### Update Grade
```
PUT /grades/{gradeId}
Content-Type: application/json

{
  "score": 92,
  "feedback": "Updated feedback"
}
```

## Response Format

### Success Response
```json
{
  "message": "Operation successful",
  "data": { ... },
  "token": "jwt_token (for auth endpoints)"
}
```

### Error Response
```json
{
  "error": {
    "message": "Error description",
    "status": 400
  }
}
```

## Status Codes

- 200: OK
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Internal Server Error

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Courses
```bash
curl -X GET http://localhost:5000/api/courses \
  -H "Content-Type: application/json"
```

### Enroll in Course
```bash
curl -X POST http://localhost:5000/api/enrollments \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "user_id",
    "courseId": "course_id"
  }'
```
