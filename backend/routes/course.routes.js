const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// Get all courses
router.get('/', async (req, res) => {
    try {
        const { category, level, search, page = 1, limit = 10 } = req.query;
        let query = { isPublished: true };

        if (category) {
            query.category = category;
        }

        if (level) {
            query.level = level;
        }

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (page - 1) * limit;
        const courses = await Course.find(query)
            .populate('instructor', 'firstName lastName email')
            .skip(skip)
            .limit(parseInt(limit))
            .sort({ createdAt: -1 });

        const total = await Course.countDocuments(query);

        res.status(200).json({
            courses,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get featured courses (top rated)
router.get('/featured', async (req, res) => {
    try {
        const courses = await Course.find({ isPublished: true })
            .populate('instructor', 'firstName lastName')
            .sort({ rating: -1 })
            .limit(3);
        res.status(200).json({ courses });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get course by ID
router.get('/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id)
            .populate('instructor', 'firstName lastName email')
            .populate('enrolledStudents', 'firstName lastName email');

        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }

        res.status(200).json({ course });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create course (instructor only)
router.post('/', async (req, res) => {
    try {
        const { title, description, category, price, level, duration, instructor } = req.body;

        if (!title || !description || !category || !price || !instructor) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const course = new Course({
            title,
            description,
            category,
            price,
            level,
            duration,
            instructor
        });

        await course.save();

        res.status(201).json({
            message: 'Course created successfully',
            course
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update course
router.put('/:id', async (req, res) => {
    try {
        const { title, description, category, price, level, duration, isPublished } = req.body;

        const course = await Course.findByIdAndUpdate(
            req.params.id,
            {
                title,
                description,
                category,
                price,
                level,
                duration,
                isPublished,
                updatedAt: Date.now()
            },
            { new: true, runValidators: true }
        );

        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }

        res.status(200).json({
            message: 'Course updated successfully',
            course
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete course
router.delete('/:id', async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }

        res.status(200).json({ message: 'Course deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
