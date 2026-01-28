# 🎓 EduHub LMS - Full Stack Application

## ✅ Status: Backend & Frontend Fully Integrated

Your Learning Management System is now a complete full-stack application with MongoDB, Express.js, and Vanilla JavaScript.

## 🚀 Quick Start (Windows)

### Option 1: Automatic Start (Easiest)
```bash
# Double-click start.bat or run:
start.bat
```
This will automatically:
- Start MongoDB
- Start Backend (port 5000)
- Start Frontend (port 8000)
- Open browser

### Option 2: Manual Start

**Terminal 1 - MongoDB:**
```bash
mongod
```

**Terminal 2 - Backend:**
```bash
cd backend
npm install
npm run seed    # First time only - creates sample data
npm start
```

**Terminal 3 - Frontend:**
```bash
cd frontend
python -m http.server 8000
```

**Open Browser:**
```
http://localhost:8000
```

## 🧪 Test Accounts (After Seeding)

```
Instructor: instructor@example.com / password123
Student:    student@example.com / password123
```

## 📚 Documentation

- **`INTEGRATION_SUMMARY.md`** - Complete overview of what was integrated
- **`BACKEND_FRONTEND_INTEGRATION.md`** - Detailed setup and testing guide
- **`README.md`** (in root) - Original project documentation

## 🔗 What's Connected

✅ User Registration & Login → MongoDB  
✅ Course Catalog → MongoDB  
✅ Course Enrollment → MongoDB  
✅ User Dashboard → Real-time data from API  
✅ JWT Authentication → Secure token-based auth  
✅ Progress Tracking → Database persistence  

## 📊 Architecture

```
Frontend (Port 8000)
    ↓ HTTP Requests
Backend API (Port 5000)
    ↓ Mongoose ODM
MongoDB (Port 27017)
```

## 🎯 Key Features Working

- User registration with validation
- Login with JWT tokens
- Browse courses from database
- Enroll in courses
- View enrolled courses on dashboard
- Track learning progress
- Protected routes (login required)
- Automatic session management

## 📁 Important Files

```
lms/
├── start.bat                          # Quick start script
├── INTEGRATION_SUMMARY.md             # What was done
├── BACKEND_FRONTEND_INTEGRATION.md    # How to use it
│
├── frontend/
│   ├── assets/js/
│   │   ├── config.js                  # API configuration
│   │   ├── auth.js                    # Login/Signup
│   │   ├── courses.js                 # Course browsing
│   │   └── dashboard.js               # User dashboard
│   └── pages/
│       ├── login.html
│       ├── signup.html
│       ├── courses.html
│       └── dashboard.html
│
└── backend/
    ├── seed.js                        # Database seeding
    ├── server.js                      # Express server
    ├── models/                        # MongoDB schemas
    └── routes/                        # API endpoints
```

## 🛠️ Tech Stack

**Frontend:**
- HTML5, CSS3, Vanilla JavaScript
- Fetch API for HTTP requests
- LocalStorage for token management

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- JWT for authentication
- bcryptjs for password hashing

## 🔐 Security

- Passwords hashed with bcryptjs
- JWT tokens for authentication
- Protected API routes
- Input validation on backend
- CORS enabled for local development

## 📝 Available Scripts

```bash
# Backend
npm start          # Start server
npm run dev        # Start with nodemon
npm run seed       # Seed database with sample data

# Frontend
python -m http.server 8000    # Start frontend server
```

## 🐛 Troubleshooting

**MongoDB not starting?**
- Install MongoDB: https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (cloud)

**Backend errors?**
- Run `npm install` in backend folder
- Check `.env` file exists with correct values

**Frontend not loading data?**
- Ensure backend is running on port 5000
- Check browser console (F12) for errors
- Verify MongoDB has data: `db.courses.find()`

**CORS errors?**
- Backend already has CORS enabled
- Make sure you're accessing frontend via http://localhost:8000

## 🎉 Success Indicators

When everything is working:
1. ✅ Login redirects to dashboard
2. ✅ Courses page shows courses from database
3. ✅ Enrollment button saves to database
4. ✅ Dashboard shows your enrolled courses
5. ✅ Browser console has no errors

## 📞 Need Help?

Check the detailed guides:
1. `INTEGRATION_SUMMARY.md` - Overview
2. `BACKEND_FRONTEND_INTEGRATION.md` - Detailed setup
3. Backend console - Error messages
4. Browser console (F12) - Frontend errors

## 🚀 Next Steps

Your LMS is ready to use! You can:
1. Create new courses (as instructor)
2. Enroll in courses (as student)
3. Track progress
4. Add more features (assignments, grades, etc.)
5. Deploy to production

---

**Made with ❤️ by Akshay**

**Status**: ✅ Fully Functional Full-Stack Application
