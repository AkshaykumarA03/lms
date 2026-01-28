# MongoDB Atlas Setup (Cloud Database - No Installation)

## Why Use MongoDB Atlas?
- ✅ No local installation needed
- ✅ Free tier available
- ✅ Works from anywhere
- ✅ Setup in 5 minutes

## Step-by-Step Setup

### 1. Create Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google
3. Choose "Free" tier (M0)

### 2. Create Cluster
1. Click "Build a Database"
2. Choose "FREE" (M0 Sandbox)
3. Select cloud provider (AWS recommended)
4. Choose region closest to you
5. Click "Create Cluster" (takes 3-5 minutes)

### 3. Create Database User
1. Click "Database Access" (left sidebar)
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `lmsuser`
5. Password: `lmspassword123` (or create your own)
6. Database User Privileges: "Read and write to any database"
7. Click "Add User"

### 4. Allow Network Access
1. Click "Network Access" (left sidebar)
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### 5. Get Connection String
1. Click "Database" (left sidebar)
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like):
   ```
   mongodb+srv://lmsuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
mongodb+srv://akakshaykumar507_db_user:<bZIkxmqUJCrlkQO9>@cluster0.ymjsq17.mongodb.net/
### 6. Update Your Backend

**Edit `backend/.env`:**
```env
PORT=5000
NODE_ENV=development

# Replace with your Atlas connection string
MONGODB_URI=mongodb+srv://lmsuser:lmspassword123@cluster0.xxxxx.mongodb.net/lms?retryWrites=true&w=majority

JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRY=7d
```

**Important:** 
- Replace `<password>` with your actual password
- Replace `cluster0.xxxxx` with your actual cluster address
- Add `/lms` before the `?` to specify database name

### 7. Test Connection

```bash
cd backend
npm start
```

You should see:
```
✓ MongoDB Connected
🚀 Server running on http://localhost:5000
```

### 8. Seed Database

```bash
npm run seed
```

## ✅ Done!

Your app now uses MongoDB Atlas (cloud database). No local MongoDB installation needed!

## Troubleshooting

**"MongoServerError: bad auth"**
- Check username and password in connection string
- Make sure you created database user (not just Atlas account)

**"Connection timeout"**
- Check Network Access allows your IP
- Try "Allow Access from Anywhere"

**"Cannot connect"**
- Verify connection string is correct
- Check cluster is running (green status)
- Wait 3-5 minutes after cluster creation

## View Your Data

1. Go to MongoDB Atlas dashboard
2. Click "Browse Collections"
3. See your `lms` database with collections:
   - users
   - courses
   - enrollments

## Free Tier Limits

- ✅ 512 MB storage
- ✅ Shared RAM
- ✅ Perfect for development
- ✅ No credit card required

---

**Next Step:** Run `npm start` in backend folder!
