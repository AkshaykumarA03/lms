# Getting Started with EduHub LMS

## Quick Start Guide

### 1. Start the Backend Server

```bash
cd backend
npm install
npm run dev
```

The backend will be available at `http://localhost:5000`

### 2. Start the Frontend

```bash
cd frontend

# Option 1: Using Python
python -m http.server 8000

# Option 2: Using Node.js http-server
npm install -g http-server
http-server

# Option 3: Using VS Code Live Server extension
# Right-click index.html and select "Open with Live Server"
```

The frontend will be available at `http://localhost:8000` or `http://localhost:5500` (Live Server)

### 3. Access the Application

1. Open your browser
2. Go to `http://localhost:8000` (or the port you specified)
3. You should see the EduHub landing page

## Testing the Application

### Create a Test Account

1. Click "Sign Up" on the landing page
2. Fill in the registration form:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Password: password123
   - User Type: Student
3. Click "Create Account"
4. You'll be redirected to the dashboard

### Explore Features

1. **Dashboard**: View your course progress and assignments
2. **Browse Courses**: Go to "Courses" page to see available courses
3. **Enroll**: Click "Enroll Now" on any course (local storage will track)
4. **View Progress**: Check your dashboard for updated progress

## Frontend Pages Overview

| Page | URL | Description |
|------|-----|-------------|
| Landing | `/index.html` | Welcome page with features |
| Login | `/pages/login.html` | User login |
| Signup | `/pages/signup.html` | New user registration |
| Courses | `/pages/courses.html` | All available courses |
| Dashboard | `/pages/dashboard.html` | Student dashboard |

## Backend API Endpoints

### Base URL: `http://localhost:5000/api`

#### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user

#### Courses
- `GET /courses` - Get all courses
- `GET /courses/:id` - Get course details
- `POST /courses` - Create course (instructor)

#### Enrollments
- `GET /enrollments` - Get all enrollments
- `POST /enrollments` - Enroll in course

#### Assignments
- `GET /assignments` - Get all assignments
- `POST /assignments/:id/submit` - Submit assignment

## Database Setup

1. Install MongoDB:
   - **Windows**: Download from mongodb.com
   - **macOS**: `brew install mongodb-community`
   - **Linux**: `sudo apt-get install mongodb`

2. Start MongoDB:
   ```bash
   # macOS
   brew services start mongodb-community
   
   # Windows
   mongod
   
   # Linux
   sudo systemctl start mongod
   ```

3. Update `.env` file with your MongoDB URI:
   ```
   MONGODB_URI=mongodb://localhost:27017/lms
   ```

## Environment Variables

Create a `.env` file in the backend folder:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/lms
JWT_SECRET=your_secret_key_here_change_this
JWT_EXPIRY=7d
FRONTEND_URL=http://localhost:8000
```

## Troubleshooting

### Frontend Issues

**Problem**: Pages not loading
- Solution: Make sure you're accessing from the correct port (8000 or 5500)
- Check browser console for errors (F12)

**Problem**: Styles not applying
- Solution: Clear browser cache (Ctrl+Shift+Delete)
- Reload page with Ctrl+F5

### Backend Issues

**Problem**: MongoDB connection error
- Solution: Ensure MongoDB is running
- Check connection string in `.env`

**Problem**: Port already in use
- Solution: Change PORT in `.env` or kill process using the port

**Problem**: Module not found error
- Solution: Run `npm install` in backend folder

## File Structure Reference

```
lms/
├── frontend/              # Frontend application
│   ├── index.html        # Main landing page
│   ├── pages/            # Additional pages
│   └── assets/           # CSS, JS, images
├── backend/              # Backend application
│   ├── server.js         # Server entry point
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   └── package.json      # Dependencies
└── README.md            # Documentation
```

## Common Tasks

### Add a New Course

1. Login as instructor
2. Navigate to "Manage Courses"
3. Fill in course details
4. Click "Create Course"

### Enroll in a Course

1. Login as student
2. Go to "Courses"
3. Browse and find desired course
4. Click "Enroll Now"
5. Check dashboard for the course

### Submit an Assignment

1. Go to dashboard
2. Find assignment under "Upcoming Assignments"
3. Click on assignment
4. Upload file or paste text
5. Click "Submit"

## API Testing

Use these tools to test the API:
- **Postman**: postman.com
- **Insomnia**: insomnia.rest
- **cURL**: Command line
- **Thunder Client**: VS Code extension

### Example cURL Request

```bash
curl -X GET http://localhost:5000/api/courses \
  -H "Content-Type: application/json"
```

## Performance Tips

1. **Frontend**:
   - Use browser DevTools to profile
   - Check Network tab for slow requests
   - Minimize console errors

2. **Backend**:
   - Monitor MongoDB queries
   - Check server logs for errors
   - Use `npm run dev` for development

## Security Notes

⚠️ **Important for Production**:
- Change JWT_SECRET in `.env`
- Use HTTPS
- Enable CORS properly
- Hash passwords (already implemented)
- Validate all inputs
- Use environment variables for sensitive data

## Next Steps

1. ✅ Setup and run the application
2. ✅ Create test accounts
3. ✅ Explore all features
4. ✅ Test API endpoints
5. 📝 Read full documentation in README.md
6. 🚀 Deploy to production

## Getting Help

- Check the README.md for detailed documentation
- Review API endpoints in the routes folder
- Check browser console for client-side errors
- Check server logs for backend errors
- Review MongoDB documents for data structure

---

**Happy coding! 🚀**
