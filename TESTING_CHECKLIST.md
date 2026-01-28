# ✅ Integration Testing Checklist

Use this checklist to verify that your backend and frontend are properly connected.

## 🚀 Pre-Testing Setup

- [ ] MongoDB is installed and running
- [ ] Backend dependencies installed (`npm install` in backend folder)
- [ ] Database seeded with sample data (`npm run seed` in backend folder)
- [ ] Backend server is running on port 5000
- [ ] Frontend server is running on port 8000

## 🧪 Test 1: User Registration

**Steps:**
1. [ ] Open http://localhost:8000/pages/signup.html
2. [ ] Fill in the registration form:
   - First Name: Test
   - Last Name: User
   - Email: test@example.com
   - Password: password123
   - Confirm Password: password123
   - User Type: Student
   - Check "I agree to terms"
3. [ ] Click "Create Account"

**Expected Results:**
- [ ] No errors in browser console (F12)
- [ ] Success message appears
- [ ] Redirects to dashboard.html
- [ ] Backend console shows: "POST /api/auth/register 201"
- [ ] MongoDB has new user: `db.users.findOne({email: "test@example.com"})`

**If Failed:**
- Check backend console for errors
- Verify MongoDB is running
- Check browser console (F12) for network errors

---

## 🧪 Test 2: User Login

**Steps:**
1. [ ] Open http://localhost:8000/pages/login.html
2. [ ] Enter credentials:
   - Email: test@example.com (or student@example.com)
   - Password: password123
3. [ ] Click "Login"

**Expected Results:**
- [ ] No errors in browser console
- [ ] Success message appears
- [ ] Redirects to dashboard.html
- [ ] Backend console shows: "POST /api/auth/login 200"
- [ ] localStorage has 'token' and 'user' items
- [ ] Dashboard shows "Welcome back, [Name]!"

**Verify localStorage:**
- [ ] Open browser console (F12)
- [ ] Type: `localStorage.getItem('token')`
- [ ] Should return a JWT token string
- [ ] Type: `localStorage.getItem('user')`
- [ ] Should return user JSON object

**If Failed:**
- Verify credentials are correct
- Check if user exists in MongoDB
- Check backend console for authentication errors

---

## 🧪 Test 3: Browse Courses

**Steps:**
1. [ ] Open http://localhost:8000/pages/courses.html
2. [ ] Wait for page to load

**Expected Results:**
- [ ] Courses appear on the page (not the hardcoded ones)
- [ ] Course data comes from MongoDB (check course titles)
- [ ] Backend console shows: "GET /api/courses 200"
- [ ] Browser console shows: "Loaded X courses"
- [ ] Each course card has:
  - [ ] Title from database
  - [ ] Description
  - [ ] Price
  - [ ] Instructor name
  - [ ] "Enroll Now" button

**Verify in Browser Console:**
```javascript
// Should show courses from database
console.log(allCourses);
```

**If Failed:**
- Check if database has courses: `db.courses.find()`
- Run seed script: `npm run seed`
- Check backend console for errors
- Verify backend is running on port 5000

---

## 🧪 Test 4: Course Enrollment

**Steps:**
1. [ ] Make sure you're logged in (do Test 2 first)
2. [ ] Go to http://localhost:8000/pages/courses.html
3. [ ] Click "Enroll Now" on any course
4. [ ] Wait for confirmation

**Expected Results:**
- [ ] Button text changes to "Enrolled! ✓"
- [ ] Button turns green
- [ ] Button becomes disabled
- [ ] Alert shows: "You have successfully enrolled in: [Course Name]"
- [ ] Backend console shows: "POST /api/enrollments 201"
- [ ] MongoDB has new enrollment: `db.enrollments.find()`

**Verify in MongoDB:**
```javascript
db.enrollments.find().pretty()
// Should show your enrollment with studentId and courseId
```

**If Failed:**
- Ensure you're logged in (check localStorage.token)
- Check backend console for errors
- Verify course ID exists in database
- Check browser console for network errors

---

## 🧪 Test 5: Dashboard - View Enrolled Courses

**Steps:**
1. [ ] Make sure you're logged in and enrolled in at least one course
2. [ ] Go to http://localhost:8000/pages/dashboard.html
3. [ ] Wait for page to load

**Expected Results:**
- [ ] Welcome message shows your name
- [ ] "Currently Learning" section shows your enrolled courses
- [ ] Each enrolled course shows:
  - [ ] Course title
  - [ ] Progress bar
  - [ ] Percentage complete
  - [ ] "Continue" button
- [ ] Backend console shows: "GET /api/enrollments/student/[id] 200"
- [ ] Browser console shows: "Loaded enrollments"

**Verify in Browser Console:**
```javascript
// Should show your user data
console.log(JSON.parse(localStorage.getItem('user')));
```

**If Failed:**
- Ensure you're logged in
- Enroll in a course first (Test 4)
- Check backend console for errors
- Verify enrollments exist in MongoDB

---

## 🧪 Test 6: Dashboard - Enroll from Recommended

**Steps:**
1. [ ] On dashboard.html, scroll to "Recommended for You" section
2. [ ] Click "Enroll Now" on a recommended course
3. [ ] Wait for confirmation

**Expected Results:**
- [ ] Button text changes to "Enrolled! ✓"
- [ ] Button turns green
- [ ] Success message appears
- [ ] "Currently Learning" section updates with new course
- [ ] Backend console shows: "POST /api/enrollments 201"

**If Failed:**
- Same troubleshooting as Test 4

---

## 🧪 Test 7: Logout

**Steps:**
1. [ ] On dashboard.html, click user avatar (top right)
2. [ ] Click "Logout" from dropdown
3. [ ] Confirm logout

**Expected Results:**
- [ ] Redirects to index.html (home page)
- [ ] localStorage.token is removed
- [ ] localStorage.user is removed
- [ ] Trying to access dashboard.html redirects to login

**Verify in Browser Console:**
```javascript
localStorage.getItem('token')  // Should return null
localStorage.getItem('user')   // Should return null
```

**If Failed:**
- Check if logout button is properly connected
- Verify JavaScript is running without errors

---

## 🧪 Test 8: Protected Route

**Steps:**
1. [ ] Logout (or clear localStorage)
2. [ ] Try to access http://localhost:8000/pages/dashboard.html directly

**Expected Results:**
- [ ] Automatically redirects to login.html
- [ ] Error message: "Session expired. Please log in again."
- [ ] Cannot access dashboard without logging in

**If Failed:**
- Check dashboard.js initialization code
- Verify token check is working

---

## 🧪 Test 9: Duplicate Enrollment Prevention

**Steps:**
1. [ ] Login and enroll in a course
2. [ ] Try to enroll in the same course again

**Expected Results:**
- [ ] Backend returns error: "Student already enrolled in this course"
- [ ] Alert shows error message
- [ ] No duplicate enrollment created in MongoDB

**Verify in MongoDB:**
```javascript
db.enrollments.find({student: ObjectId("your_user_id")})
// Should not have duplicates for same course
```

---

## 🧪 Test 10: API Error Handling

**Steps:**
1. [ ] Stop the backend server
2. [ ] Try to login or load courses

**Expected Results:**
- [ ] Error message appears: "Network error. Please try again."
- [ ] Browser console shows fetch error
- [ ] No crashes or blank pages

**Then:**
1. [ ] Restart backend server
2. [ ] Refresh page
3. [ ] Everything should work again

---

## 📊 Final Verification

### Backend Console Should Show:
```
✓ MongoDB Connected
🚀 Server running on http://localhost:5000
POST /api/auth/register 201
POST /api/auth/login 200
GET /api/courses 200
POST /api/enrollments 201
GET /api/enrollments/student/[id] 200
```

### Browser Console Should Show:
```
✓ No errors (red text)
✓ Successful API calls
✓ Data loaded messages
```

### MongoDB Should Have:
```javascript
db.users.count()        // > 0
db.courses.count()      // > 0
db.enrollments.count()  // > 0 (after enrolling)
```

### localStorage Should Have:
```javascript
localStorage.token      // JWT token string
localStorage.user       // User object JSON
```

---

## ✅ All Tests Passed?

If all tests pass, your integration is **100% working**! 🎉

### What You've Verified:
- [x] Frontend can communicate with backend
- [x] Authentication system works
- [x] JWT tokens are properly handled
- [x] Courses load from database
- [x] Enrollments save to database
- [x] Dashboard displays real data
- [x] Protected routes work
- [x] Error handling works
- [x] Logout clears session
- [x] Duplicate prevention works

---

## 🐛 Common Issues & Solutions

### Issue: "Network Error"
**Solution:** 
- Ensure backend is running on port 5000
- Check if MongoDB is running
- Verify no firewall blocking

### Issue: "401 Unauthorized"
**Solution:**
- Login again to get fresh token
- Check if token exists in localStorage
- Token might be expired (7 days default)

### Issue: "No courses showing"
**Solution:**
- Run seed script: `npm run seed`
- Check MongoDB: `db.courses.find()`
- Verify backend is connected to correct database

### Issue: "CORS Error"
**Solution:**
- Backend already has CORS enabled
- Make sure you're accessing via http://localhost:8000
- Don't use file:// protocol

### Issue: "Cannot read property of undefined"
**Solution:**
- Check browser console for exact error
- Verify API response structure matches frontend expectations
- Check if data is being populated correctly

---

## 📝 Testing Notes

**Date Tested:** _______________

**Tester:** _______________

**Results:**
- [ ] All tests passed
- [ ] Some tests failed (list below)
- [ ] Need to retest

**Failed Tests:**
1. _______________
2. _______________
3. _______________

**Notes:**
_______________________________________________
_______________________________________________
_______________________________________________

---

**Status**: Ready for testing! Follow each test in order for best results.
