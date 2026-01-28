const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const Assignment = require('../models/Assignment');
const Achievement = require('../models/Achievement');

// Get student statistics
router.get('/student/:studentId', async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ student: req.params.studentId });
        const achievements = await Achievement.find({ student: req.params.studentId });
        
        const completedCourses = enrollments.filter(e => e.status === 'completed').length;
        const totalHours = enrollments.reduce((sum, e) => sum + (e.progress?.percentageComplete || 0), 0);
        
        const stats = {
            enrolledCourses: enrollments.length,
            completedCourses,
            hoursLearned: Math.round(totalHours / 10),
            achievements: achievements.length
        };
        
        res.status(200).json({ stats });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
