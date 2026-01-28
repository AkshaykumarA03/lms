const mongoose = require('mongoose');

const AchievementSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    icon: {
        type: String,
        default: '🏆'
    },
    type: {
        type: String,
        enum: ['course', 'assignment', 'streak', 'grade', 'enrollment'],
        required: true
    },
    earnedDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Achievement', AchievementSchema);
