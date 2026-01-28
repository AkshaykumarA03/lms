const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const User = require('../models/User');
const Certificate = require('../models/Certificate');

/**
 * Enroll user in a course
 * POST /api/enrollments
 */
exports.enrollCourse = async (req, res) => {
    try {
        const { userId, courseId } = req.body;

        if (!userId || !courseId) {
            return res.status(400).json({
                success: false,
                message: 'User ID and Course ID are required'
            });
        }

        // Check if user already enrolled
        const existingEnrollment = await Enrollment.findOne({
            userId,
            courseId
        });

        if (existingEnrollment) {
            return res.status(409).json({
                success: false,
                message: 'User already enrolled in this course'
            });
        }

        // Verify user and course exist
        const user = await User.findById(userId);
        const course = await Course.findById(courseId);

        if (!user || !course) {
            return res.status(404).json({
                success: false,
                message: 'User or Course not found'
            });
        }

        // Create enrollment
        const enrollment = await Enrollment.create({
            userId,
            courseId,
            enrollmentDate: new Date(),
            status: 'active',
            progress: 0
        });

        res.status(201).json({
            success: true,
            message: 'Successfully enrolled in course',
            enrollment: {
                _id: enrollment._id,
                userId: enrollment.userId,
                courseId: enrollment.courseId,
                enrollmentDate: enrollment.enrollmentDate,
                status: enrollment.status,
                progress: enrollment.progress
            }
        });
    } catch (error) {
        console.error('Enrollment error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to enroll in course',
            error: error.message
        });
    }
};

/**
 * Get user enrollments
 * GET /api/enrollments/user/:userId
 */
exports.getUserEnrollments = async (req, res) => {
    try {
        const { userId } = req.params;

        const enrollments = await Enrollment.find({ userId })
            .populate('courseId', 'title description duration level instructor')
            .sort({ enrollmentDate: -1 });

        res.json({
            success: true,
            count: enrollments.length,
            enrollments: enrollments.map(enrollment => ({
                _id: enrollment._id,
                course: enrollment.courseId,
                enrollmentDate: enrollment.enrollmentDate,
                status: enrollment.status,
                progress: enrollment.progress,
                completedAt: enrollment.completedAt
            }))
        });
    } catch (error) {
        console.error('Get enrollments error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve enrollments',
            error: error.message
        });
    }
};

/**
 * Update course progress
 * PUT /api/enrollments/:enrollmentId/progress
 */
exports.updateProgress = async (req, res) => {
    try {
        const { enrollmentId } = req.params;
        const { progress } = req.body;

        if (progress < 0 || progress > 100) {
            return res.status(400).json({
                success: false,
                message: 'Progress must be between 0 and 100'
            });
        }

        const enrollment = await Enrollment.findByIdAndUpdate(
            enrollmentId,
            { progress },
            { new: true }
        ).populate('courseId', 'title');

        if (!enrollment) {
            return res.status(404).json({
                success: false,
                message: 'Enrollment not found'
            });
        }

        // If completion reached 100%, mark as completed
        if (progress === 100) {
            enrollment.status = 'completed';
            enrollment.completedAt = new Date();
            await enrollment.save();
        }

        res.json({
            success: true,
            message: 'Progress updated successfully',
            enrollment: {
                _id: enrollment._id,
                course: enrollment.courseId,
                progress: enrollment.progress,
                status: enrollment.status,
                completedAt: enrollment.completedAt
            }
        });
    } catch (error) {
        console.error('Update progress error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update progress',
            error: error.message
        });
    }
};

/**
 * Complete course and issue certificate
 * POST /api/enrollments/:enrollmentId/complete
 */
exports.completeCourse = async (req, res) => {
    try {
        const { enrollmentId } = req.params;
        const { grade = 'Pass' } = req.body;

        const enrollment = await Enrollment.findById(enrollmentId);

        if (!enrollment) {
            return res.status(404).json({
                success: false,
                message: 'Enrollment not found'
            });
        }

        if (enrollment.progress < 70) {
            return res.status(400).json({
                success: false,
                message: 'Minimum 70% progress required to complete course'
            });
        }

        // Update enrollment
        enrollment.status = 'completed';
        enrollment.completedAt = new Date();
        await enrollment.save();

        // Generate certificate
        const user = await User.findById(enrollment.userId);
        const course = await Course.findById(enrollment.courseId);

        const certificate = await Certificate.create({
            userId: enrollment.userId,
            courseId: enrollment.courseId,
            courseName: course.title,
            studentName: `${user.firstName} ${user.lastName}`,
            instructorName: course.instructor || 'EduHub Instructor',
            completionPercentage: enrollment.progress,
            grade: grade,
            courseLevel: course.level || 'Intermediate',
            issueStatus: 'issued'
        });

        res.json({
            success: true,
            message: 'Course completed and certificate issued',
            enrollment: {
                _id: enrollment._id,
                status: enrollment.status,
                completedAt: enrollment.completedAt
            },
            certificate: {
                _id: certificate._id,
                certificateId: certificate.certificateId,
                verificationCode: certificate.verificationCode,
                issuedDate: certificate.issuedDate,
                validUntil: certificate.validUntil
            }
        });
    } catch (error) {
        console.error('Complete course error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to complete course',
            error: error.message
        });
    }
};

/**
 * Get enrollment by ID
 * GET /api/enrollments/:enrollmentId
 */
exports.getEnrollmentById = async (req, res) => {
    try {
        const { enrollmentId } = req.params;

        const enrollment = await Enrollment.findById(enrollmentId)
            .populate('userId', 'firstName lastName email')
            .populate('courseId', 'title description duration level instructor');

        if (!enrollment) {
            return res.status(404).json({
                success: false,
                message: 'Enrollment not found'
            });
        }

        res.json({
            success: true,
            enrollment: {
                _id: enrollment._id,
                user: enrollment.userId,
                course: enrollment.courseId,
                enrollmentDate: enrollment.enrollmentDate,
                completedAt: enrollment.completedAt,
                status: enrollment.status,
                progress: enrollment.progress
            }
        });
    } catch (error) {
        console.error('Get enrollment error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve enrollment',
            error: error.message
        });
    }
};

/**
 * Unenroll from course
 * DELETE /api/enrollments/:enrollmentId
 */
exports.unenrollCourse = async (req, res) => {
    try {
        const { enrollmentId } = req.params;

        const enrollment = await Enrollment.findByIdAndDelete(enrollmentId);

        if (!enrollment) {
            return res.status(404).json({
                success: false,
                message: 'Enrollment not found'
            });
        }

        res.json({
            success: true,
            message: 'Successfully unenrolled from course'
        });
    } catch (error) {
        console.error('Unenroll error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to unenroll',
            error: error.message
        });
    }
};

/**
 * Get all enrollments (admin)
 * GET /api/enrollments
 */
exports.getAllEnrollments = async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;
        const skip = (page - 1) * limit;

        let query = {};
        if (status) {
            query.status = status;
        }

        const enrollments = await Enrollment.find(query)
            .populate('userId', 'firstName lastName email')
            .populate('courseId', 'title')
            .skip(skip)
            .limit(parseInt(limit))
            .sort({ enrollmentDate: -1 });

        const total = await Enrollment.countDocuments(query);

        res.json({
            success: true,
            total,
            pages: Math.ceil(total / limit),
            currentPage: page,
            enrollments: enrollments.map(enrollment => ({
                _id: enrollment._id,
                user: enrollment.userId,
                course: enrollment.courseId,
                enrollmentDate: enrollment.enrollmentDate,
                completedAt: enrollment.completedAt,
                status: enrollment.status,
                progress: enrollment.progress
            }))
        });
    } catch (error) {
        console.error('Get all enrollments error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve enrollments',
            error: error.message
        });
    }
};
