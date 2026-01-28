const mongoose = require('mongoose');

const AssignmentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide an assignment title']
    },
    description: {
        type: String,
        required: true
    },
    course: {
        type: mongoose.Schema.ObjectId,
        ref: 'Course',
        required: true
    },
    dueDate: {
        type: Date,
        required: true
    },
    totalPoints: {
        type: Number,
        required: true,
        default: 100
    },
    attachments: [String],
    submissions: [{
        student: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true
        },
        submissionDate: Date,
        status: {
            type: String,
            enum: ['submitted', 'pending', 'graded'],
            default: 'pending'
        },
        fileUrl: String,
        feedback: String,
        score: {
            type: Number,
            default: 0
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Assignment', AssignmentSchema);
