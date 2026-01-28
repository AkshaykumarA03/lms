const mongoose = require('mongoose');

const EnrollmentSchema = new mongoose.Schema({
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
    enrollmentDate: {
        type: Date,
        default: Date.now
    },
    completionDate: {
        type: Date,
        default: null
    },
    progress: {
        lessonsCompleted: {
            type: Number,
            default: 0
        },
        totalLessons: {
            type: Number,
            default: 0
        },
        percentageComplete: {
            type: Number,
            default: 0
        }
    },
    status: {
        type: String,
        enum: ['active', 'completed', 'dropped'],
        default: 'active'
    },
    certificateId: {
        type: mongoose.Schema.ObjectId,
        ref: 'Certificate',
        default: null
    },
    notes: {
        type: String,
        default: ''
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

module.exports = mongoose.model('Enrollment', EnrollmentSchema);
