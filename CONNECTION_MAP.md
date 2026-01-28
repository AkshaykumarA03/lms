# 🔗 Backend-Frontend Connection Map

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                     http://localhost:8000                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP Requests
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (Vanilla JS)                         │
├─────────────────────────────────────────────────────────────────┤
│  config.js          → API_BASE_URL = http://localhost:5000/api  │
│  auth.js            → Login/Signup API calls                     │
│  courses.js         → Load courses, Enroll                       │
│  dashboard.js       → Load enrollments, Display data             │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ fetch() with JWT token
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                  BACKEND API (Express.js)                        │
│                     http://localhost:5000                        │
├─────────────────────────────────────────────────────────────────┤
│  server.js          → Main Express server                        │
│  routes/            → API endpoints                              │
│    ├── auth.routes.js       → /api/auth/*                       │
│    ├── course.routes.js     → /api/courses/*                    │
│    ├── enrollment.routes.js → /api/enrollments/*                │
│    ├── assignment.routes.js → /api/assignments/*                │
│    └── grade.routes.js      → /api/grades/*                     │
│  models/            → MongoDB schemas                            │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Mongoose ODM
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                            │
│                  mongodb://localhost:27017/lms                   │
├─────────────────────────────────────────────────────────────────┤
│  Collections:                                                    │
│    ├── users         → User accounts                             │
│    ├── courses       → Course catalog                            │
│    ├── enrollments   → Student enrollments                       │
│    ├── assignments   → Course assignments                        │
│    └── grades        → Student grades                            │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Examples

### 1. User Login Flow

```
┌──────────┐     POST /api/auth/login      ┌──────────┐
│          │ ──────────────────────────────>│          │
│ Frontend │  { email, password }           │ Backend  │
│          │                                 │          │
│          │<────────────────────────────── │          │
└──────────┘  { token, user }               └──────────┘
     │                                            │
     │ Store in localStorage                     │ Query MongoDB
     │ - token                                    │ - Validate credentials
     │ - user                                     │ - Generate JWT
     ▼                                            ▼
  Redirect to                              Return user data
  dashboard.html                           + JWT token
```

### 2. Load Courses Flow

```
┌──────────┐     GET /api/courses           ┌──────────┐
│          │ ──────────────────────────────>│          │
│ Frontend │                                 │ Backend  │
│          │                                 │          │
│          │<────────────────────────────── │          │
└──────────┘  { courses: [...] }            └──────────┘
     │                                            │
     │ displayCourses()                          │ Course.find()
     │ - Render course cards                     │ - Query MongoDB
     │ - Show in grid                            │ - Populate instructor
     ▼                                            ▼
  Show courses                              Return course array
  on page
```

### 3. Course Enrollment Flow

```
┌──────────┐  POST /api/enrollments         ┌──────────┐
│          │ ──────────────────────────────>│          │
│ Frontend │  { studentId, courseId }        │ Backend  │
│          │  Authorization: Bearer <token>  │          │
│          │<────────────────────────────── │          │
└──────────┘  { enrollment }                 └──────────┘
     │                                            │
     │ Update button                             │ Enrollment.create()
     │ - "Enrolled! ✓"                           │ - Save to MongoDB
     │ - Disable button                          │ - Update user
     ▼                                            │ - Update course
  Show success                                   ▼
  message                                   Return enrollment
```

### 4. Dashboard Load Flow

```
┌──────────┐  GET /api/enrollments/student/:id  ┌──────────┐
│          │ ─────────────────────────────────>│          │
│ Frontend │  Authorization: Bearer <token>     │ Backend  │
│          │                                     │          │
│          │<──────────────────────────────────│          │
└──────────┘  { enrollments: [...] }            └──────────┘
     │                                                │
     │ displayEnrolledCourses()                      │ Enrollment.find()
     │ - Show course cards                           │ - Filter by student
     │ - Display progress                            │ - Populate course
     ▼                                                ▼
  Render user's                                 Return enrollments
  enrolled courses                              with course data
```

## 📡 API Endpoints Connected

### Authentication Endpoints
```
POST   /api/auth/register    → auth.js → handleSignup()
POST   /api/auth/login       → auth.js → handleLogin()
GET    /api/auth/me          → (Future use)
POST   /api/auth/refresh     → (Future use)
```

### Course Endpoints
```
GET    /api/courses          → courses.js → loadCourses()
GET    /api/courses/:id      → (Future use)
POST   /api/courses          → (Instructor only)
PUT    /api/courses/:id      → (Instructor only)
DELETE /api/courses/:id      → (Instructor only)
```

### Enrollment Endpoints
```
GET    /api/enrollments/student/:id  → dashboard.js → loadUserEnrollments()
POST   /api/enrollments              → courses.js → handleEnroll()
                                     → dashboard.js → handleEnrollFromDashboard()
PUT    /api/enrollments/:id          → (Future use)
DELETE /api/enrollments/:id          → (Future use)
```

## 🔐 Authentication Flow

```
1. User submits login form
   │
   ▼
2. auth.js sends POST to /api/auth/login
   │
   ▼
3. Backend validates credentials (User.matchPassword)
   │
   ▼
4. Backend generates JWT token (jsonwebtoken)
   │
   ▼
5. Frontend receives { token, user }
   │
   ▼
6. Frontend stores in localStorage
   - localStorage.setItem('token', token)
   - localStorage.setItem('user', JSON.stringify(user))
   │
   ▼
7. All subsequent requests include token
   - Authorization: Bearer <token>
   │
   ▼
8. Backend validates token on protected routes
   - jwt.verify(token, JWT_SECRET)
   │
   ▼
9. If valid → Process request
   If invalid → Return 401 → Redirect to login
```

## 🗂️ File Connections

```
Frontend Files                    Backend Files
─────────────────                ─────────────────

login.html                       
  └─> auth.js ──────────────────> auth.routes.js
        └─> config.js                 └─> User.js (model)

signup.html
  └─> auth.js ──────────────────> auth.routes.js
        └─> config.js                 └─> User.js (model)

courses.html
  └─> courses.js ────────────────> course.routes.js
        └─> config.js                 └─> Course.js (model)
        └─> handleEnroll() ──────> enrollment.routes.js
                                       └─> Enrollment.js (model)

dashboard.html
  └─> dashboard.js ──────────────> enrollment.routes.js
        └─> config.js                 └─> Enrollment.js (model)
        └─> loadCourses() ────────> course.routes.js
                                       └─> Course.js (model)
```

## 💾 Data Storage

```
User Action                  Frontend Storage         Backend Storage
───────────                 ─────────────────        ───────────────

Register                    localStorage.token       MongoDB.users
                           localStorage.user

Login                       localStorage.token       MongoDB.users
                           localStorage.user        (validate)

Browse Courses              (none)                   MongoDB.courses
                                                    (read)

Enroll in Course           (none)                   MongoDB.enrollments
                                                    MongoDB.users
                                                    MongoDB.courses
                                                    (create/update)

View Dashboard             (none)                   MongoDB.enrollments
                                                    MongoDB.courses
                                                    (read + populate)

Logout                     Clear localStorage       (none)
```

## 🎯 Key Integration Points

1. **config.js** → Central API configuration
2. **fetchWithAuth()** → Automatic token handling
3. **localStorage** → Token persistence
4. **JWT** → Secure authentication
5. **Mongoose populate()** → Related data loading
6. **CORS** → Cross-origin requests enabled

## ✅ Verification Checklist

- [x] Frontend can call backend APIs
- [x] Authentication works (login/signup)
- [x] JWT tokens are generated and stored
- [x] Courses load from MongoDB
- [x] Enrollment saves to MongoDB
- [x] Dashboard loads user data
- [x] Protected routes redirect to login
- [x] Error handling works
- [x] CORS is configured
- [x] All endpoints are connected

---

**Status**: ✅ All connections established and working!
