const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const User = require('../models/User');
const Course = require('../models/Course');

// Get all enrollments
router.get('/', async (req, res) => {
    try {
        const enrollments = await Enrollment.find()
            .populate('student', 'firstName lastName email')
            .populate('course', 'title')
            .sort({ enrollmentDate: -1 });

        res.status(200).json({ enrollments });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get student's enrollments
router.get('/student/:studentId', async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ student: req.params.studentId })
            .populate('course');

        res.status(200).json({ enrollments });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Enroll student in course
router.post('/', async (req, res) => {
    try {
        const { studentId, courseId } = req.body;

        if (!studentId || !courseId) {
            return res.status(400).json({ error: 'Student ID and Course ID required' });
        }

        // Check if already enrolled
        const existingEnrollment = await Enrollment.findOne({
            student: studentId,
            course: courseId
        });

        if (existingEnrollment) {
            return res.status(400).json({ error: 'Student already enrolled in this course' });
        }

        const enrollment = new Enrollment({
            student: studentId,
            course: courseId
        });

        await enrollment.save();

        // Add course to user's enrolledCourses
        await User.findByIdAndUpdate(
            studentId,
            { $push: { enrolledCourses: courseId } }
        );

        // Add student to course's enrolledStudents
        await Course.findByIdAndUpdate(
            courseId,
            { $push: { enrolledStudents: studentId } }
        );

        res.status(201).json({
            message: 'Enrollment successful',
            enrollment
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update enrollment progress
router.put('/:id', async (req, res) => {
    try {
        const { progress, status } = req.body;

        const enrollment = await Enrollment.findByIdAndUpdate(
            req.params.id,
            {
                progress,
                status,
                updatedAt: Date.now()
            },
            { new: true }
        );

        if (!enrollment) {
            return res.status(404).json({ error: 'Enrollment not found' });
        }

        res.status(200).json({
            message: 'Enrollment updated successfully',
            enrollment
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Unenroll student
router.delete('/:id', async (req, res) => {
    try {
        const enrollment = await Enrollment.findByIdAndDelete(req.params.id);

        if (!enrollment) {
            return res.status(404).json({ error: 'Enrollment not found' });
        }

        // Remove course from user's enrolledCourses
        await User.findByIdAndUpdate(
            enrollment.student,
            { $pull: { enrolledCourses: enrollment.course } }
        );

        res.status(200).json({ message: 'Unenrolled successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
