# Backend-Frontend Integration Setup Guide

## ✅ Integration Complete!

The frontend is now fully connected to the backend API. All authentication, course management, and enrollment features now communicate with the MongoDB database through the Express.js backend.

## 🚀 Quick Start

### 1. Start MongoDB
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### 2. Start Backend Server
```bash
cd backend
npm install
npm start
```
Backend will run on: `http://localhost:5000`

### 3. Start Frontend
```bash
cd frontend
# Option 1: Using Python
python -m http.server 8000

# Option 2: Using Node.js http-server
npx http-server -p 8000
```
Frontend will run on: `http://localhost:8000`

## 🔗 What's Connected

### Authentication (auth.js)
- ✅ User Registration → `POST /api/auth/register`
- ✅ User Login → `POST /api/auth/login`
- ✅ JWT token storage in localStorage
- ✅ Automatic redirect on authentication

### Courses (courses.js)
- ✅ Load all courses → `GET /api/courses`
- ✅ Dynamic course display from database
- ✅ Course enrollment → `POST /api/enrollments`
- ✅ Search and filter functionality

### Dashboard (dashboard.js)
- ✅ Load user enrollments → `GET /api/enrollments/student/:id`
- ✅ Display enrolled courses with progress
- ✅ Load recommended courses → `GET /api/courses`
- ✅ Enroll from dashboard → `POST /api/enrollments`

## 📝 API Configuration

All API endpoints are configured in `frontend/assets/js/config.js`:
- Base URL: `http://localhost:5000/api`
- Authentication: JWT Bearer tokens
- Auto-redirect on 401 (unauthorized)

## 🔐 Authentication Flow

1. User registers/logs in
2. Backend returns JWT token + user data
3. Token stored in `localStorage.token`
4. User data stored in `localStorage.user`
5. All subsequent requests include `Authorization: Bearer <token>` header
6. On logout, tokens are cleared

## 📦 Required Files Updated

### New Files:
- `frontend/assets/js/config.js` - API configuration

### Updated Files:
- `frontend/assets/js/auth.js` - Connected to backend auth endpoints
- `frontend/assets/js/courses.js` - Connected to backend courses/enrollments
- `frontend/assets/js/dashboard.js` - Connected to backend data loading
- `frontend/pages/login.html` - Added config.js script
- `frontend/pages/signup.html` - Added config.js script
- `frontend/pages/courses.html` - Added config.js script
- `frontend/pages/dashboard.html` - Added config.js script

## 🧪 Testing the Integration

### Test User Registration:
1. Go to `http://localhost:8000/pages/signup.html`
2. Fill in the form and submit
3. Check MongoDB for new user: `db.users.find()`
4. Should redirect to dashboard

### Test Login:
1. Go to `http://localhost:8000/pages/login.html`
2. Enter registered credentials
3. Should receive JWT token and redirect to dashboard

### Test Course Enrollment:
1. Login first
2. Go to `http://localhost:8000/pages/courses.html`
3. Click "Enroll Now" on any course
4. Check MongoDB: `db.enrollments.find()`

### Test Dashboard:
1. Login first
2. Go to `http://localhost:8000/pages/dashboard.html`
3. Should see enrolled courses loaded from database
4. Should see recommended courses from database

## 🔧 Environment Variables

Make sure your `backend/.env` file has:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lms
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRY=7d
NODE_ENV=development
```

## 🐛 Troubleshooting

### CORS Errors:
- Backend already has CORS enabled
- Make sure backend is running on port 5000

### 401 Unauthorized:
- Check if token exists in localStorage
- Token might be expired (7 days default)
- Try logging in again

### Network Errors:
- Ensure backend server is running
- Check MongoDB is running
- Verify ports 5000 (backend) and 8000 (frontend) are not in use

### Data Not Loading:
- Open browser console (F12) to see errors
- Check backend console for error messages
- Verify MongoDB has data: `db.courses.find()`

## 📊 Database Collections

The system uses these MongoDB collections:
- `users` - User accounts
- `courses` - Course catalog
- `enrollments` - Student enrollments
- `assignments` - Course assignments
- `grades` - Student grades

## 🎯 Next Steps

To add sample data to test:
```javascript
// In MongoDB shell or Compass
use lms

// Add sample course
db.courses.insertOne({
  title: "Test Course",
  description: "A test course",
  category: "Programming",
  price: 49.99,
  level: "Beginner",
  duration: "10 hours",
  isPublished: true,
  instructor: ObjectId("your_user_id_here"),
  enrolledStudents: [],
  rating: 4.5,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

## ✨ Features Now Working

- ✅ User registration with validation
- ✅ User login with JWT authentication
- ✅ Protected routes (dashboard requires login)
- ✅ Course browsing from database
- ✅ Course enrollment tracking
- ✅ User enrollment history
- ✅ Progress tracking
- ✅ Automatic session management
- ✅ Logout functionality

## 🎉 Success!

Your LMS frontend is now fully integrated with the backend. All user interactions are saved to MongoDB and retrieved through the Express.js API.
