const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

// Get all assignments
router.get('/', async (req, res) => {
    try {
        const assignments = await Assignment.find()
            .populate('course', 'title')
            .sort({ dueDate: 1 });

        res.status(200).json({ assignments });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get assignments by course
router.get('/course/:courseId', async (req, res) => {
    try {
        const assignments = await Assignment.find({ course: req.params.courseId })
            .sort({ dueDate: 1 });

        res.status(200).json({ assignments });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get assignments by student (from enrolled courses)
router.get('/student/:studentId', async (req, res) => {
    try {
        const Enrollment = require('../models/Enrollment');
        const enrollments = await Enrollment.find({ student: req.params.studentId });
        const courseIds = enrollments.map(e => e.course);
        
        const assignments = await Assignment.find({ course: { $in: courseIds } })
            .populate('course', 'title')
            .sort({ dueDate: 1 });

        res.status(200).json({ assignments });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get assignment by ID
router.get('/:id', async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id)
            .populate('course');

        if (!assignment) {
            return res.status(404).json({ error: 'Assignment not found' });
        }

        res.status(200).json({ assignment });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create assignment
router.post('/', async (req, res) => {
    try {
        const { title, description, course, dueDate, totalPoints } = req.body;

        if (!title || !description || !course || !dueDate) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const assignment = new Assignment({
            title,
            description,
            course,
            dueDate,
            totalPoints: totalPoints || 100
        });

        await assignment.save();

        res.status(201).json({
            message: 'Assignment created successfully',
            assignment
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Submit assignment
router.post('/:id/submit', async (req, res) => {
    try {
        const { student, fileUrl } = req.body;

        if (!student || !fileUrl) {
            return res.status(400).json({ error: 'Student ID and file URL required' });
        }

        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).json({ error: 'Assignment not found' });
        }

        // Add submission
        assignment.submissions.push({
            student,
            submissionDate: Date.now(),
            fileUrl,
            status: 'submitted'
        });

        await assignment.save();

        res.status(201).json({
            message: 'Assignment submitted successfully',
            assignment
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Grade submission
router.put('/:id/grade', async (req, res) => {
    try {
        const { studentId, score, feedback } = req.body;

        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).json({ error: 'Assignment not found' });
        }

        const submission = assignment.submissions.find(
            s => s.student.toString() === studentId
        );

        if (!submission) {
            return res.status(404).json({ error: 'Submission not found' });
        }

        submission.score = score;
        submission.feedback = feedback;
        submission.status = 'graded';

        await assignment.save();

        res.status(200).json({
            message: 'Submission graded successfully',
            assignment
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
