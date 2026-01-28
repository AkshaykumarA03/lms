const express = require('express');
const router = express.Router();
const Achievement = require('../models/Achievement');

// Get student achievements
router.get('/student/:studentId', async (req, res) => {
    try {
        const achievements = await Achievement.find({ student: req.params.studentId })
            .sort({ earnedDate: -1 });
        res.status(200).json({ achievements });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Award achievement
router.post('/', async (req, res) => {
    try {
        const achievement = new Achievement(req.body);
        await achievement.save();
        res.status(201).json({ message: 'Achievement awarded', achievement });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
