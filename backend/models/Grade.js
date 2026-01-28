const mongoose = require('mongoose');

const GradeSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    course: {
        type: mongoose.Schema.ObjectId,
        ref: 'Course',
        required: true
    },
    assignment: {
        type: mongoose.Schema.ObjectId,
        ref: 'Assignment'
    },
    quiz: {
        type: mongoose.Schema.ObjectId,
        ref: 'Quiz'
    },
    score: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    maxScore: {
        type: Number,
        default: 100
    },
    grade: {
        type: String,
        enum: ['A', 'B', 'C', 'D', 'F'],
        default: null
    },
    feedback: {
        type: String,
        default: ''
    },
    gradedBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
    },
    gradedAt: {
        type: Date,
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Grade', GradeSchema);
