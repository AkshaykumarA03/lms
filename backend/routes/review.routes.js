const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

// Get course reviews
router.get('/course/:courseId', async (req, res) => {
    try {
        const reviews = await Review.find({ course: req.params.courseId })
            .populate('student', 'firstName lastName')
            .sort({ createdAt: -1 });
        res.status(200).json({ reviews });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create review
router.post('/', async (req, res) => {
    try {
        const review = new Review(req.body);
        await review.save();
        res.status(201).json({ message: 'Review created', review });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
