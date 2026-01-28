# EduHub - Learning Management System (LMS)

A comprehensive Learning Management System built with modern web technologies. This LMS allows students to enroll in courses, access course materials, submit assignments, and track their progress. Instructors can create and manage courses, assign homework, and grade student submissions.

## 📁 Project Structure

```
lms/
├── frontend/
│   ├── index.html                 # Landing page
│   ├── assets/
│   │   ├── css/
│   │   │   ├── style.css         # Global styles
│   │   │   ├── navbar.css        # Navigation styles
│   │   │   ├── auth.css          # Authentication styles
│   │   │   ├── courses.css       # Courses page styles
│   │   │   └── dashboard.css     # Dashboard styles
│   │   ├── js/
│   │   │   ├── main.js           # Main JavaScript
│   │   │   ├── auth.js           # Authentication logic
│   │   │   ├── courses.js        # Courses page logic
│   │   │   └── dashboard.js      # Dashboard logic
│   │   └── images/               # Image assets
│   └── pages/
│       ├── login.html            # Login page
│       ├── signup.html           # Signup page
│       ├── courses.html          # All courses
│       └── dashboard.html        # Student dashboard
│
├── backend/
│   ├── server.js                 # Main server file
│   ├── package.json              # Dependencies
│   ├── .env                      # Environment variables
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Course.js            # Course schema
│   │   ├── Enrollment.js        # Enrollment schema
│   │   ├── Assignment.js        # Assignment schema
│   │   └── Grade.js             # Grade schema
│   ├── routes/
│   │   ├── auth.routes.js       # Auth endpoints
│   │   ├── user.routes.js       # User endpoints
│   │   ├── course.routes.js     # Course endpoints
│   │   ├── enrollment.routes.js # Enrollment endpoints
│   │   ├── assignment.routes.js # Assignment endpoints
│   │   └── grade.routes.js      # Grade endpoints
│   ├── controllers/             # Business logic (future)
│   ├── middleware/              # Custom middleware (future)
│   └── config/                  # Configuration files (future)
│
├── database/
│   └── seeds/                   # Database seeders (future)
│
└── README.md                    # Project documentation
```

## 🚀 Features

### Student Features
- **User Registration & Authentication** - Sign up and login
- **Course Discovery** - Browse and search courses by category, level, and price
- **Course Enrollment** - Enroll in courses
- **Learning Dashboard** - View enrolled courses and track progress
- **Assignment Submission** - Submit assignments and receive feedback
- **Grade Tracking** - View grades and performance
- **Progress Monitoring** - Track learning progress
- **Course Materials** - Access lessons, videos, and resources

### Instructor Features
- **Course Creation** - Create and publish courses
- **Course Management** - Update course content and settings
- **Assignment Management** - Create assignments and set due dates
- **Student Grading** - Grade submissions and provide feedback
- **Progress Analytics** - View student progress and analytics
- **Resource Upload** - Upload course materials and resources

### Admin Features
- **User Management** - Manage all users
- **Course Moderation** - Approve/reject courses
- **System Analytics** - View system-wide analytics
- **Content Management** - Manage all content

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Responsive design with flexbox and grid
- **JavaScript (Vanilla)** - No dependencies, lightweight
- **LocalStorage** - Client-side data persistence

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Cors** - Cross-origin requests

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Open `index.html` in a web browser or use a local server:
```bash
# Using Python
python -m http.server 8000

# Or using Node.js http-server
npm install -g http-server
http-server
```

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with the following variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lms
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

4. Start MongoDB:
```bash
# macOS
brew services start mongodb-community

# Windows
mongod

# Linux
sudo systemctl start mongod
```

5. Start the server:
```bash
# Development with nodemon
npm run dev

# Production
npm start
```

The server will run on `http://localhost:5000`

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh-token` - Refresh JWT token

### User Endpoints
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/:id/courses` - Get user's enrolled courses

### Course Endpoints
- `GET /api/courses` - Get all courses (with filters and pagination)
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create new course (instructor)
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Enrollment Endpoints
- `GET /api/enrollments` - Get all enrollments
- `GET /api/enrollments/student/:studentId` - Get student enrollments
- `POST /api/enrollments` - Enroll student in course
- `PUT /api/enrollments/:id` - Update enrollment progress
- `DELETE /api/enrollments/:id` - Unenroll student

### Assignment Endpoints
- `GET /api/assignments` - Get all assignments
- `GET /api/assignments/course/:courseId` - Get course assignments
- `GET /api/assignments/:id` - Get assignment details
- `POST /api/assignments` - Create assignment
- `POST /api/assignments/:id/submit` - Submit assignment
- `PUT /api/assignments/:id/grade` - Grade submission

### Grade Endpoints
- `GET /api/grades` - Get all grades
- `GET /api/grades/student/:studentId` - Get student grades
- `GET /api/grades/course/:courseId` - Get course grades
- `POST /api/grades` - Create grade
- `PUT /api/grades/:id` - Update grade

## 🔐 Authentication

The system uses JWT (JSON Web Tokens) for authentication:

1. User registers/logs in → Receives JWT token
2. Token stored in localStorage
3. Token sent in Authorization header for protected requests
4. Token validated on backend
5. Logout removes token from localStorage

## 🎨 Frontend Pages

1. **Landing Page** (`index.html`)
   - Hero section
   - Features overview
   - Featured courses
   - Call-to-action sections

2. **Login Page** (`pages/login.html`)
   - Email and password login
   - Remember me option
   - Forgot password link
   - Sign up link

3. **Signup Page** (`pages/signup.html`)
   - Registration form
   - Student/Instructor selection
   - Terms acceptance
   - Login redirect

4. **Courses Page** (`pages/courses.html`)
   - Course listings
   - Filter by category, level, price
   - Search functionality
   - Sort options
   - Pagination

5. **Dashboard** (`pages/dashboard.html`)
   - Welcome message
   - Learning statistics
   - Ongoing courses
   - Assignments list
   - Recommended courses

## 🗄️ Database Schema

### User Schema
```javascript
{
  firstName, lastName, email, password,
  role: 'student|instructor|admin',
  profilePicture, bio, phone, dateOfBirth,
  address: { street, city, state, country, zipCode },
  isVerified, isActive,
  enrolledCourses: [courseId],
  createdAt, updatedAt
}
```

### Course Schema
```javascript
{
  title, description, category, price, level,
  instructor: userId,
  thumbnail, rating, reviews: [],
  modules: [{ title, lessons: [{ title, content, videoUrl }] }],
  enrolledStudents: [userId],
  duration, isPublished,
  createdAt, updatedAt
}
```

### Enrollment Schema
```javascript
{
  student: userId, course: courseId,
  enrollmentDate, completionDate,
  progress: { lessonsCompleted, totalLessons, percentageComplete },
  status: 'active|completed|dropped',
  certificateId, notes,
  createdAt, updatedAt
}
```

## 🔧 Environment Variables

Create a `.env` file in the backend folder:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/lms
JWT_SECRET=your_secret_key_change_this
JWT_EXPIRY=7d
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
FRONTEND_URL=http://localhost:3000
```

## 📝 Usage Examples

### Register User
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

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get All Courses
```bash
curl http://localhost:5000/api/courses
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

## 🚀 Future Enhancements

- [ ] Payment integration (Stripe/PayPal)
- [ ] Video streaming with HLS
- [ ] Real-time notifications
- [ ] Discussion forums
- [ ] Peer review system
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Certificate generation
- [ ] Social features (following, messaging)
- [ ] API documentation (Swagger)
- [ ] Unit and integration tests
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Cloud deployment (AWS, Azure, GCP)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 💬 Support

For support, email support@eduhub.com or open an issue on GitHub.

## 👨‍💻 Author

Created with ❤️ by Akshay

## 🙏 Acknowledgments

- Express.js community
- MongoDB documentation
- JWT authentication guides
- Modern CSS practices
- Web accessibility standards

---

**Happy Learning! 📚**
