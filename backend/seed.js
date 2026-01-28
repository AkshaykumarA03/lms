const mongoose = require('mongoose');
const User = require('./models/User');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');
const Assignment = require('./models/Assignment');
const Achievement = require('./models/Achievement');
const Review = require('./models/Review');
require('dotenv').config();

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/lms');
        console.log('✓ Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Course.deleteMany({});
        await Enrollment.deleteMany({});
        await Assignment.deleteMany({});
        await Achievement.deleteMany({});
        await Review.deleteMany({});
        console.log('✓ Cleared existing data');

        // Create users
        const instructor = await User.create({
            firstName: 'John',
            lastName: 'Instructor',
            email: 'instructor@example.com',
            password: 'password123',
            role: 'instructor',
            isVerified: true,
            isActive: true
        });

        const student = await User.create({
            firstName: 'Jane',
            lastName: 'Student',
            email: 'student@example.com',
            password: 'password123',
            role: 'student',
            isVerified: true,
            isActive: true
        });
        console.log('✓ Created users');

        // Create 15 courses
        const courses = await Course.insertMany([
            {
                title: 'Web Development Masterclass',
                description: 'Learn HTML, CSS, JavaScript, and modern frameworks from scratch',
                category: 'web-development',
                price: 49.99,
                level: 'beginner',
                duration: 40,
                instructor: instructor._id,
                rating: 4.9,
                isPublished: true
            },
            {
                title: 'Data Science Fundamentals',
                description: 'Master Python, SQL, and data visualization techniques',
                category: 'data-science',
                price: 59.99,
                level: 'intermediate',
                duration: 35,
                instructor: instructor._id,
                rating: 4.8,
                isPublished: true
            },
            {
                title: 'UI/UX Design Principles',
                description: 'Create beautiful and user-friendly interfaces',
                category: 'design',
                price: 44.99,
                level: 'beginner',
                duration: 25,
                instructor: instructor._id,
                rating: 4.7,
                isPublished: true
            },
            {
                title: 'Mobile App Development',
                description: 'Build iOS and Android apps with React Native',
                category: 'programming',
                price: 64.99,
                level: 'advanced',
                duration: 50,
                instructor: instructor._id,
                rating: 4.6,
                isPublished: true
            },
            {
                title: 'Cloud Computing with AWS',
                description: 'Deploy and scale applications on AWS cloud platform',
                category: 'other',
                price: 74.99,
                level: 'intermediate',
                duration: 45,
                instructor: instructor._id,
                rating: 4.8,
                isPublished: true
            },
            {
                title: 'Machine Learning for Beginners',
                description: 'Introduction to ML algorithms and practical applications',
                category: 'data-science',
                price: 69.99,
                level: 'beginner',
                duration: 38,
                instructor: instructor._id,
                rating: 4.7,
                isPublished: true
            },
            {
                title: 'Advanced JavaScript',
                description: 'Deep dive into JavaScript ES6+ features',
                category: 'programming',
                price: 54.99,
                level: 'advanced',
                duration: 30,
                instructor: instructor._id,
                rating: 4.9,
                isPublished: true
            },
            {
                title: 'Python for Data Analysis',
                description: 'Learn pandas, numpy, and data manipulation',
                category: 'data-science',
                price: 49.99,
                level: 'intermediate',
                duration: 28,
                instructor: instructor._id,
                rating: 4.6,
                isPublished: true
            },
            {
                title: 'Graphic Design Essentials',
                description: 'Master Adobe Photoshop and Illustrator',
                category: 'design',
                price: 39.99,
                level: 'beginner',
                duration: 20,
                instructor: instructor._id,
                rating: 4.5,
                isPublished: true
            },
            {
                title: 'Full Stack Development',
                description: 'Build complete web applications from scratch',
                category: 'web-development',
                price: 79.99,
                level: 'advanced',
                duration: 60,
                instructor: instructor._id,
                rating: 4.9,
                isPublished: true
            },
            {
                title: 'Digital Marketing Fundamentals',
                description: 'Learn SEO, social media, and content marketing',
                category: 'business',
                price: 44.99,
                level: 'beginner',
                duration: 25,
                instructor: instructor._id,
                rating: 4.4,
                isPublished: true
            },
            {
                title: 'Cybersecurity Basics',
                description: 'Protect systems and networks from threats',
                category: 'other',
                price: 59.99,
                level: 'intermediate',
                duration: 35,
                instructor: instructor._id,
                rating: 4.7,
                isPublished: true
            },
            {
                title: 'React Native Development',
                description: 'Build cross-platform mobile apps',
                category: 'programming',
                price: 69.99,
                level: 'intermediate',
                duration: 42,
                instructor: instructor._id,
                rating: 4.8,
                isPublished: true
            },
            {
                title: 'Database Design & SQL',
                description: 'Master relational databases and SQL queries',
                category: 'programming',
                price: 49.99,
                level: 'beginner',
                duration: 30,
                instructor: instructor._id,
                rating: 4.6,
                isPublished: true
            },
            {
                title: 'DevOps Engineering',
                description: 'CI/CD, Docker, Kubernetes, and automation',
                category: 'other',
                price: 84.99,
                level: 'advanced',
                duration: 55,
                instructor: instructor._id,
                rating: 4.9,
                isPublished: true
            }
        ]);
        console.log(`✓ Created ${courses.length} courses`);

        // Create enrollments
        const enrollments = await Enrollment.insertMany([
            {
                student: student._id,
                course: courses[0]._id,
                progress: { lessonsCompleted: 13, totalLessons: 20, percentageComplete: 65 },
                status: 'active'
            },
            {
                student: student._id,
                course: courses[1]._id,
                progress: { lessonsCompleted: 9, totalLessons: 20, percentageComplete: 45 },
                status: 'active'
            },
            {
                student: student._id,
                course: courses[2]._id,
                progress: { lessonsCompleted: 6, totalLessons: 20, percentageComplete: 30 },
                status: 'active'
            }
        ]);
        console.log(`✓ Created ${enrollments.length} enrollments`);

        // Create assignments
        const assignments = await Assignment.insertMany([
            {
                title: 'JavaScript Project - Todo App',
                description: 'Build a functional todo application with local storage',
                course: courses[0]._id,
                dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                totalPoints: 100
            },
            {
                title: 'Data Analysis Report',
                description: 'Analyze and visualize the provided dataset',
                course: courses[1]._id,
                dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
                totalPoints: 100
            },
            {
                title: 'Design Mockup',
                description: 'Create a mobile app mockup using Figma',
                course: courses[2]._id,
                dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                totalPoints: 100
            }
        ]);
        console.log(`✓ Created ${assignments.length} assignments`);

        // Create achievements
        const achievements = await Achievement.insertMany([
            {
                student: student._id,
                title: 'First Course Enrolled',
                description: 'Enrolled in your first course',
                icon: '🎓',
                type: 'enrollment'
            },
            {
                student: student._id,
                title: '3 Courses Active',
                description: 'Learning 3 courses simultaneously',
                icon: '📚',
                type: 'course'
            }
        ]);
        console.log(`✓ Created ${achievements.length} achievements`);

        // Create reviews
        const reviews = await Review.insertMany([
            {
                student: student._id,
                course: courses[0]._id,
                rating: 5,
                comment: 'Excellent course! Very comprehensive and easy to follow.',
                helpful: 12
            },
            {
                student: student._id,
                course: courses[1]._id,
                rating: 4,
                comment: 'Great content, but could use more practical examples.',
                helpful: 8
            }
        ]);
        console.log(`✓ Created ${reviews.length} reviews`);

        console.log('\n✅ Database seeded successfully!');
        console.log('\nTest Accounts:');
        console.log('Instructor: instructor@example.com / password123');
        console.log('Student: student@example.com / password123');
        console.log(`\nData Created:`);
        console.log(`- ${courses.length} courses`);
        console.log(`- ${enrollments.length} enrollments`);
        console.log(`- ${assignments.length} assignments`);
        console.log(`- ${achievements.length} achievements`);
        console.log(`- ${reviews.length} reviews`);
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
