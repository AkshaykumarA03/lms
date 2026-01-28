const express = require('express');
const router = express.Router();
const Grade = require('../models/Grade');

// Get all grades
router.get('/', async (req, res) => {
    try {
        const grades = await Grade.find()
            .populate('student', 'firstName lastName')
            .populate('course', 'title')
            .sort({ gradedAt: -1 });

        res.status(200).json({ grades });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get student's grades
router.get('/student/:studentId', async (req, res) => {
    try {
        const grades = await Grade.find({ student: req.params.studentId })
            .populate('course', 'title')
            .sort({ gradedAt: -1 });

        res.status(200).json({ grades });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get course grades
router.get('/course/:courseId', async (req, res) => {
    try {
        const grades = await Grade.find({ course: req.params.courseId })
            .populate('student', 'firstName lastName')
            .sort({ gradedAt: -1 });

        res.status(200).json({ grades });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create grade
router.post('/', async (req, res) => {
    try {
        const { student, course, score, maxScore, feedback, gradedBy } = req.body;

        if (!student || !course || score === undefined) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // Calculate letter grade
        const percentage = (score / (maxScore || 100)) * 100;
        let letterGrade = 'F';
        if (percentage >= 90) letterGrade = 'A';
        else if (percentage >= 80) letterGrade = 'B';
        else if (percentage >= 70) letterGrade = 'C';
        else if (percentage >= 60) letterGrade = 'D';

        const grade = new Grade({
            student,
            course,
            score,
            maxScore: maxScore || 100,
            grade: letterGrade,
            feedback,
            gradedBy,
            gradedAt: Date.now()
        });

        await grade.save();

        res.status(201).json({
            message: 'Grade created successfully',
            grade
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update grade
router.put('/:id', async (req, res) => {
    try {
        const { score, feedback } = req.body;

        const grade = await Grade.findByIdAndUpdate(
            req.params.id,
            {
                score,
                feedback,
                updatedAt: Date.now()
            },
            { new: true }
        );

        if (!grade) {
            return res.status(404).json({ error: 'Grade not found' });
        }

        res.status(200).json({
            message: 'Grade updated successfully',
            grade
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
