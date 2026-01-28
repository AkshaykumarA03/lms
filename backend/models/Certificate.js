const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
    certificateId: {
        type: String,
        unique: true,
        required: true,
        default: () => 'CERT-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9)
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    courseName: {
        type: String,
        required: true
    },
    studentName: {
        type: String,
        required: true
    },
    instructorName: {
        type: String,
        default: 'EduHub Instructor'
    },
    issuedDate: {
        type: Date,
        default: Date.now
    },
    validUntil: {
        type: Date,
        default: () => {
            const date = new Date();
            date.setFullYear(date.getFullYear() + 2); // Valid for 2 years
            return date;
        }
    },
    courseDuration: {
        type: String,
        default: '4 weeks'
    },
    completionPercentage: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    grade: {
        type: String,
        enum: ['A', 'B', 'C', 'Pass'],
        default: 'Pass'
    },
    courseLevel: {
        type: String,
        enum: ['Beginner', 'Intermediate', 'Advanced'],
        default: 'Intermediate'
    },
    certificateUrl: {
        type: String,
        default: null
    },
    verificationCode: {
        type: String,
        unique: true,
        default: () => Math.random().toString(36).substr(2, 8).toUpperCase()
    },
    issueStatus: {
        type: String,
        enum: ['pending', 'issued', 'verified'],
        default: 'pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Index for quick lookup
certificateSchema.index({ userId: 1, courseId: 1 });
certificateSchema.index({ verificationCode: 1 });
certificateSchema.index({ certificateId: 1 });

// Middleware to update updatedAt
certificateSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Certificate', certificateSchema);
