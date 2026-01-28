const Certificate = require('../models/Certificate');
const User = require('../models/User');
const Course = require('../models/Course');

/**
 * Generate Certificate for user course completion
 * POST /api/certificates/generate
 */
exports.generateCertificate = async (req, res) => {
    try {
        const { userId, courseId, completionPercentage, grade } = req.body;

        // Validate input
        if (!userId || !courseId) {
            return res.status(400).json({
                success: false,
                message: 'User ID and Course ID are required'
            });
        }

        if (completionPercentage < 70) {
            return res.status(400).json({
                success: false,
                message: 'Minimum 70% completion required to issue certificate'
            });
        }

        // Fetch user and course details
        const user = await User.findById(userId);
        const course = await Course.findById(courseId);

        if (!user || !course) {
            return res.status(404).json({
                success: false,
                message: 'User or Course not found'
            });
        }

        // Check if certificate already exists
        const existingCertificate = await Certificate.findOne({
            userId,
            courseId
        });

        if (existingCertificate && existingCertificate.issueStatus === 'issued') {
            return res.status(409).json({
                success: false,
                message: 'Certificate already issued for this course'
            });
        }

        // Create or update certificate
        const certificateData = {
            userId,
            courseId,
            courseName: course.title,
            studentName: `${user.firstName} ${user.lastName}`,
            instructorName: course.instructor || 'EduHub Instructor',
            completionPercentage: Math.min(completionPercentage, 100),
            grade: grade || 'Pass',
            courseLevel: course.level || 'Intermediate',
            issueStatus: 'issued'
        };

        let certificate;
        if (existingCertificate) {
            certificate = await Certificate.findByIdAndUpdate(
                existingCertificate._id,
                certificateData,
                { new: true }
            );
        } else {
            certificate = await Certificate.create(certificateData);
        }

        res.status(201).json({
            success: true,
            message: 'Certificate generated successfully',
            certificate: {
                _id: certificate._id,
                certificateId: certificate.certificateId,
                studentName: certificate.studentName,
                courseName: certificate.courseName,
                issuedDate: certificate.issuedDate,
                validUntil: certificate.validUntil,
                completionPercentage: certificate.completionPercentage,
                grade: certificate.grade,
                verificationCode: certificate.verificationCode,
                issueStatus: certificate.issueStatus
            }
        });
    } catch (error) {
        console.error('Certificate generation error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to generate certificate',
            error: error.message
        });
    }
};

/**
 * Get user certificates
 * GET /api/certificates/user/:userId
 */
exports.getUserCertificates = async (req, res) => {
    try {
        const { userId } = req.params;

        const certificates = await Certificate.find({ userId })
            .populate('courseId', 'title')
            .sort({ issuedDate: -1 });

        res.json({
            success: true,
            count: certificates.length,
            certificates: certificates.map(cert => ({
                _id: cert._id,
                certificateId: cert.certificateId,
                courseName: cert.courseName,
                studentName: cert.studentName,
                issuedDate: cert.issuedDate,
                validUntil: cert.validUntil,
                completionPercentage: cert.completionPercentage,
                grade: cert.grade,
                verificationCode: cert.verificationCode,
                issueStatus: cert.issueStatus
            }))
        });
    } catch (error) {
        console.error('Get certificates error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve certificates',
            error: error.message
        });
    }
};

/**
 * Get certificate by ID
 * GET /api/certificates/:certificateId
 */
exports.getCertificateById = async (req, res) => {
    try {
        const { certificateId } = req.params;

        const certificate = await Certificate.findById(certificateId)
            .populate('courseId', 'title description')
            .populate('userId', 'firstName lastName email');

        if (!certificate) {
            return res.status(404).json({
                success: false,
                message: 'Certificate not found'
            });
        }

        res.json({
            success: true,
            certificate: {
                _id: certificate._id,
                certificateId: certificate.certificateId,
                studentName: certificate.studentName,
                courseName: certificate.courseName,
                instructorName: certificate.instructorName,
                issuedDate: certificate.issuedDate,
                validUntil: certificate.validUntil,
                courseDuration: certificate.courseDuration,
                completionPercentage: certificate.completionPercentage,
                grade: certificate.grade,
                courseLevel: certificate.courseLevel,
                verificationCode: certificate.verificationCode,
                issueStatus: certificate.issueStatus,
                course: certificate.courseId,
                user: certificate.userId
            }
        });
    } catch (error) {
        console.error('Get certificate error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve certificate',
            error: error.message
        });
    }
};

/**
 * Verify certificate by verification code
 * GET /api/certificates/verify/:verificationCode
 */
exports.verifyCertificate = async (req, res) => {
    try {
        const { verificationCode } = req.params;

        const certificate = await Certificate.findOne({ verificationCode })
            .populate('courseId', 'title')
            .populate('userId', 'firstName lastName');

        if (!certificate) {
            return res.status(404).json({
                success: false,
                message: 'Certificate verification failed - Invalid code',
                verified: false
            });
        }

        // Check if certificate is still valid
        const isValid = new Date() <= certificate.validUntil;

        res.json({
            success: true,
            verified: true,
            message: 'Certificate verified successfully',
            certificate: {
                certificateId: certificate.certificateId,
                studentName: certificate.studentName,
                courseName: certificate.courseName,
                issuedDate: certificate.issuedDate,
                validUntil: certificate.validUntil,
                completionPercentage: certificate.completionPercentage,
                grade: certificate.grade,
                courseLevel: certificate.courseLevel,
                issueStatus: certificate.issueStatus,
                isCurrentlyValid: isValid
            }
        });
    } catch (error) {
        console.error('Certificate verification error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to verify certificate',
            verified: false,
            error: error.message
        });
    }
};

/**
 * Download certificate as PDF
 * GET /api/certificates/:certificateId/download
 */
exports.downloadCertificate = async (req, res) => {
    try {
        const { certificateId } = req.params;

        const certificate = await Certificate.findById(certificateId);

        if (!certificate) {
            return res.status(404).json({
                success: false,
                message: 'Certificate not found'
            });
        }

        // For now, return certificate data that can be used to generate PDF on frontend
        const certificateHTML = generateCertificateHTML(certificate);

        res.json({
            success: true,
            message: 'Certificate ready for download',
            certificateData: {
                certificateId: certificate.certificateId,
                html: certificateHTML,
                fileName: `${certificate.certificateId}.pdf`
            }
        });
    } catch (error) {
        console.error('Download certificate error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to download certificate',
            error: error.message
        });
    }
};

/**
 * Generate certificate HTML for PDF generation
 */
function generateCertificateHTML(certificate) {
    const formattedDate = new Date(certificate.issuedDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Certificate of Completion</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Georgia', serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    background: #f0f0f0;
                }
                .certificate {
                    width: 900px;
                    height: 650px;
                    background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
                    border: 8px solid transparent;
                    border-image: linear-gradient(135deg, #2563eb, #10b981) 1;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                    padding: 60px;
                    position: relative;
                    overflow: hidden;
                }
                .certificate::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 8px;
                    background: linear-gradient(90deg, #2563eb, #10b981, #f59e0b);
                }
                .certificate-header {
                    text-align: center;
                    margin-bottom: 40px;
                }
                .logo {
                    font-size: 48px;
                    font-weight: bold;
                    background: linear-gradient(135deg, #2563eb, #10b981);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    margin-bottom: 10px;
                }
                .certificate-title {
                    font-size: 48px;
                    font-weight: bold;
                    color: #1f2937;
                    margin-bottom: 5px;
                }
                .certificate-subtitle {
                    font-size: 16px;
                    color: #6b7280;
                    font-style: italic;
                }
                .certificate-body {
                    text-align: center;
                    margin: 40px 0;
                    line-height: 1.8;
                }
                .certificate-body p {
                    font-size: 14px;
                    color: #4b5563;
                    margin-bottom: 20px;
                }
                .student-name {
                    font-size: 36px;
                    font-weight: bold;
                    color: #2563eb;
                    margin: 30px 0;
                    text-decoration: underline;
                }
                .course-name {
                    font-size: 20px;
                    color: #1f2937;
                    margin: 20px 0;
                    font-weight: bold;
                }
                .achievement-details {
                    display: flex;
                    justify-content: space-around;
                    margin: 30px 0;
                    padding: 20px;
                    background: #f3f4f6;
                    border-radius: 8px;
                }
                .detail-box {
                    text-align: center;
                }
                .detail-label {
                    font-size: 12px;
                    color: #6b7280;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    margin-bottom: 5px;
                }
                .detail-value {
                    font-size: 18px;
                    font-weight: bold;
                    color: #2563eb;
                }
                .certificate-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-end;
                    margin-top: 40px;
                    border-top: 1px solid #e5e7eb;
                    padding-top: 20px;
                }
                .signature-box {
                    text-align: center;
                }
                .signature-line {
                    width: 150px;
                    border-top: 2px solid #1f2937;
                    margin-bottom: 5px;
                }
                .signature-name {
                    font-size: 12px;
                    color: #4b5563;
                }
                .verification-code {
                    font-size: 11px;
                    color: #9ca3af;
                    text-align: center;
                    margin-top: 10px;
                }
                .certificate-id {
                    position: absolute;
                    bottom: 10px;
                    right: 20px;
                    font-size: 10px;
                    color: #d1d5db;
                }
            </style>
        </head>
        <body>
            <div class="certificate">
                <div class="certificate-header">
                    <div class="logo">E</div>
                    <div class="certificate-title">Certificate of Completion</div>
                    <div class="certificate-subtitle">This is to certify that</div>
                </div>

                <div class="certificate-body">
                    <div class="student-name">${certificate.studentName}</div>
                    <p>has successfully completed the course</p>
                    <div class="course-name">${certificate.courseName}</div>
                    <p>on ${formattedDate}</p>

                    <div class="achievement-details">
                        <div class="detail-box">
                            <div class="detail-label">Completion</div>
                            <div class="detail-value">${certificate.completionPercentage}%</div>
                        </div>
                        <div class="detail-box">
                            <div class="detail-label">Grade</div>
                            <div class="detail-value">${certificate.grade}</div>
                        </div>
                        <div class="detail-box">
                            <div class="detail-label">Level</div>
                            <div class="detail-value">${certificate.courseLevel}</div>
                        </div>
                    </div>

                    <p style="margin-top: 20px; font-size: 12px; color: #6b7280;">
                        This certificate is valid until ${new Date(certificate.validUntil).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                </div>

                <div class="certificate-footer">
                    <div class="signature-box">
                        <div class="signature-line"></div>
                        <div class="signature-name">Instructor Signature</div>
                        <div style="font-size: 11px; color: #4b5563;">${certificate.instructorName}</div>
                    </div>
                    <div class="signature-box">
                        <div class="signature-line"></div>
                        <div class="signature-name">Director</div>
                        <div style="font-size: 11px; color: #4b5563;">EduHub Learning</div>
                    </div>
                </div>

                <div class="verification-code">
                    Verification Code: ${certificate.verificationCode}
                </div>
                <div class="certificate-id">
                    ID: ${certificate.certificateId}
                </div>
            </div>
        </body>
        </html>
    `;
}

/**
 * Delete certificate (admin only)
 * DELETE /api/certificates/:certificateId
 */
exports.deleteCertificate = async (req, res) => {
    try {
        const { certificateId } = req.params;

        const certificate = await Certificate.findByIdAndDelete(certificateId);

        if (!certificate) {
            return res.status(404).json({
                success: false,
                message: 'Certificate not found'
            });
        }

        res.json({
            success: true,
            message: 'Certificate deleted successfully'
        });
    } catch (error) {
        console.error('Delete certificate error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete certificate',
            error: error.message
        });
    }
};

/**
 * Get all certificates (admin only)
 * GET /api/certificates
 */
exports.getAllCertificates = async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;
        const skip = (page - 1) * limit;

        let query = {};
        if (status) {
            query.issueStatus = status;
        }

        const certificates = await Certificate.find(query)
            .populate('userId', 'firstName lastName email')
            .populate('courseId', 'title')
            .skip(skip)
            .limit(parseInt(limit))
            .sort({ issuedDate: -1 });

        const total = await Certificate.countDocuments(query);

        res.json({
            success: true,
            total,
            pages: Math.ceil(total / limit),
            currentPage: page,
            certificates: certificates.map(cert => ({
                _id: cert._id,
                certificateId: cert.certificateId,
                studentName: cert.studentName,
                courseName: cert.courseName,
                issuedDate: cert.issuedDate,
                completionPercentage: cert.completionPercentage,
                grade: cert.grade,
                issueStatus: cert.issueStatus,
                user: cert.userId,
                course: cert.courseId
            }))
        });
    } catch (error) {
        console.error('Get all certificates error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve certificates',
            error: error.message
        });
    }
};
