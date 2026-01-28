/**
 * Certificates JavaScript
 * Handles certificate display, generation, download, and verification
 */

// API Base URL
const API_BASE_URL = 'http://localhost:5000/api';

document.addEventListener('DOMContentLoaded', function() {
    try {
        initializeCertificatesPage();
    } catch (error) {
        console.error('Certificates page initialization error:', error);
        showError('Failed to initialize certificates page');
    }
});

/**
 * Initialize certificates page
 */
function initializeCertificatesPage() {
    const user = localStorage.getItem('user');
    if (!user) {
        showError('Please login to view certificates');
        return;
    }

    const userData = JSON.parse(user);
    loadUserCertificates(userData._id);
    initializeCertificateForm();
}

/**
 * Load user certificates from backend
 */
function loadUserCertificates(userId) {
    try {
        // For now, show placeholder message
        const container = document.getElementById('certificatesContainer');
        
        // In production, fetch from backend:
        // fetch(`${API_BASE_URL}/certificates/user/${userId}`)
        //     .then(response => response.json())
        //     .then(data => displayCertificates(data.certificates))
        //     .catch(error => {
        //         console.error('Load certificates error:', error);
        //         showError('Failed to load certificates');
        //     });

        // Mock data for demonstration
        const mockCertificates = [
            {
                _id: '1',
                certificateId: 'CERT-1234567890-abc123def',
                courseName: 'Web Development Masterclass',
                studentName: 'John Doe',
                instructorName: 'Sarah Chen',
                issuedDate: new Date('2025-12-15'),
                validUntil: new Date('2027-12-15'),
                completionPercentage: 95,
                grade: 'A',
                courseLevel: 'Intermediate',
                verificationCode: 'VERIFY123',
                issueStatus: 'issued'
            },
            {
                _id: '2',
                certificateId: 'CERT-1234567891-def456ghi',
                courseName: 'Data Science Fundamentals',
                studentName: 'John Doe',
                instructorName: 'Dr. Michael Zhang',
                issuedDate: new Date('2025-11-20'),
                validUntil: new Date('2027-11-20'),
                completionPercentage: 88,
                grade: 'A',
                courseLevel: 'Beginner',
                verificationCode: 'VERIFY456',
                issueStatus: 'issued'
            },
            {
                _id: '3',
                certificateId: 'CERT-1234567892-ghi789jkl',
                courseName: 'UI/UX Design Principles',
                studentName: 'John Doe',
                instructorName: 'Emma Rodriguez',
                issuedDate: new Date('2025-10-05'),
                validUntil: new Date('2027-10-05'),
                completionPercentage: 92,
                grade: 'A',
                courseLevel: 'Intermediate',
                verificationCode: 'VERIFY789',
                issueStatus: 'issued'
            },
            {
                _id: '4',
                certificateId: 'CERT-1234567893-jkl012mno',
                courseName: 'Advanced Python Programming',
                studentName: 'John Doe',
                instructorName: 'James Wilson',
                issuedDate: new Date('2025-09-12'),
                validUntil: new Date('2027-09-12'),
                completionPercentage: 100,
                grade: 'A',
                courseLevel: 'Advanced',
                verificationCode: 'VERIFY012',
                issueStatus: 'issued'
            }
        ];

        if (mockCertificates.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #9ca3af;">
                    <p style="font-size: 18px; margin-bottom: 10px;">No certificates yet</p>
                    <p>Complete courses to earn certificates</p>
                </div>
            `;
        } else {
            displayCertificates(mockCertificates);
        }
    } catch (error) {
        console.error('Load certificates error:', error);
        showError('Failed to load certificates');
    }
}

/**
 * Display certificates in UI
 */
function displayCertificates(certificates) {
    const container = document.getElementById('certificatesContainer');
    
    container.innerHTML = certificates.map(cert => `
        <div class="certificate-item" style="
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 20px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.08);
            transition: box-shadow 0.3s ease;
        " onmouseover="this.style.boxShadow='0 8px 20px rgba(0,0,0,0.12)'" onmouseout="this.style.boxShadow='0 2px 8px rgba(0,0,0,0.08)'">
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div style="flex: 1;">
                    <div style="
                        font-size: 24px;
                        font-weight: bold;
                        color: #2563eb;
                        margin-bottom: 10px;
                    ">${cert.courseName}</div>
                    
                    <div style="
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                        gap: 15px;
                        margin-bottom: 15px;
                    ">
                        <div>
                            <div style="font-size: 12px; color: #6b7280; text-transform: uppercase; margin-bottom: 5px;">Student</div>
                            <div style="font-weight: 600; color: #1f2937;">${cert.studentName}</div>
                        </div>
                        <div>
                            <div style="font-size: 12px; color: #6b7280; text-transform: uppercase; margin-bottom: 5px;">Issued Date</div>
                            <div style="font-weight: 600; color: #1f2937;">${new Date(cert.issuedDate).toLocaleDateString()}</div>
                        </div>
                        <div>
                            <div style="font-size: 12px; color: #6b7280; text-transform: uppercase; margin-bottom: 5px;">Grade</div>
                            <div style="font-weight: 600; color: #2563eb;">${cert.grade}</div>
                        </div>
                        <div>
                            <div style="font-size: 12px; color: #6b7280; text-transform: uppercase; margin-bottom: 5px;">Completion</div>
                            <div style="font-weight: 600; color: #10b981;">${cert.completionPercentage}%</div>
                        </div>
                    </div>

                    <div style="
                        padding: 10px;
                        background: #f3f4f6;
                        border-radius: 8px;
                        margin-bottom: 15px;
                        font-size: 12px;
                        color: #6b7280;
                    ">
                        Valid until: ${new Date(cert.validUntil).toLocaleDateString()}
                    </div>

                    <div style="
                        padding: 10px;
                        background: #eff6ff;
                        border-radius: 8px;
                        border-left: 4px solid #2563eb;
                        font-size: 11px;
                        color: #1f2937;
                        margin-bottom: 15px;
                    ">
                        <strong>Verification Code:</strong> ${cert.verificationCode}
                    </div>
                </div>

                <div style="
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    margin-left: 20px;
                ">
                    <button onclick="downloadCertificate('${cert.certificateId}')" class="btn btn-primary" style="
                        padding: 10px 16px;
                        font-size: 13px;
                        white-space: nowrap;
                    ">Download PDF</button>
                    <button onclick="verifyCertificate('${cert.verificationCode}')" class="btn btn-secondary" style="
                        padding: 10px 16px;
                        font-size: 13px;
                        white-space: nowrap;
                    ">Verify</button>
                    <button onclick="shareCertificate('${cert.certificateId}')" class="btn" style="
                        padding: 10px 16px;
                        font-size: 13px;
                        background: #667eea;
                        color: white;
                        border: none;
                        border-radius: 8px;
                        cursor: pointer;
                        white-space: nowrap;
                    ">Share</button>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Initialize certificate generation form
 */
function initializeCertificateForm() {
    const form = document.getElementById('certificateForm');
    
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const completionPercentage = parseInt(document.getElementById('completionPercentage').value);
        const grade = document.getElementById('gradeSelect').value;

        if (completionPercentage < 70) {
            showError('Minimum 70% completion required');
            return;
        }

        generateTestCertificate(completionPercentage, grade);
    });
}

/**
 * Generate test certificate
 */
function generateTestCertificate(completionPercentage, grade) {
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        
        if (!user) {
            showError('User not found');
            return;
        }

        // Show confirmation
        const confirmed = confirm(
            `Generate certificate?\n\nCourse: Web Development Masterclass\nCompletion: ${completionPercentage}%\nGrade: ${grade}\n\nContinue?`
        );

        if (!confirmed) {
            showWarning('Certificate generation cancelled');
            return;
        }

        // In production, send to backend:
        // const certificateData = {
        //     userId: user._id,
        //     courseId: 'course_id',
        //     completionPercentage,
        //     grade
        // };
        // fetch(`${API_BASE_URL}/certificates/generate`, {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(certificateData)
        // })
        // .then(response => response.json())
        // .then(data => {
        //     if (data.success) {
        //         showSuccess('Certificate generated successfully!');
        //         loadUserCertificates(user._id);
        //     } else {
        //         showError(data.message);
        //     }
        // });

        // Mock success response
        showSuccess('Certificate generated successfully! Refresh to see it.');
        document.getElementById('certificateForm').reset();
        
        // Log action
        console.log('Certificate generated:', {
            user: user.firstName,
            completionPercentage,
            grade,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Generate certificate error:', error);
        showError('Failed to generate certificate');
    }
}

/**
 * Download certificate as PDF
 */
function downloadCertificate(certificateId) {
    try {
        const confirmed = confirm('Download certificate as PDF?\n\nThis will open the certificate in your browser.');
        
        if (!confirmed) {
            showWarning('Download cancelled');
            return;
        }

        // In production:
        // fetch(`${API_BASE_URL}/certificates/${certificateId}/download`)
        //     .then(response => response.json())
        //     .then(data => {
        //         if (data.success) {
        //             // Generate PDF from HTML
        //             const printWindow = window.open('', '', 'height=650,width=900');
        //             printWindow.document.write(data.certificateData.html);
        //             printWindow.document.close();
        //             printWindow.print();
        //         }
        //     });

        showSuccess('Certificate ready to download (PDF feature coming soon)');
        console.log('Download certificate:', certificateId);

    } catch (error) {
        console.error('Download certificate error:', error);
        showError('Failed to download certificate');
    }
}

/**
 * Verify certificate
 */
function verifyCertificate(verificationCode) {
    try {
        const verified = confirm(
            `Verify Certificate?\n\nCode: ${verificationCode}\n\nThis will check if the certificate is valid and authentic.`
        );

        if (!verified) {
            showWarning('Verification cancelled');
            return;
        }

        // In production:
        // fetch(`${API_BASE_URL}/certificates/verify/${verificationCode}`)
        //     .then(response => response.json())
        //     .then(data => {
        //         if (data.verified) {
        //             showSuccess(
        //                 `Certificate Verified!\n\n${data.certificate.studentName}\n${data.certificate.courseName}\nValid: ${data.certificate.isCurrentlyValid ? 'Yes' : 'Expired'}`
        //             );
        //         } else {
        //             showError('Certificate verification failed');
        //         }
        //     });

        showSuccess(
            `Certificate Verified!\n\nCode: ${verificationCode}\nStatus: Valid\nValid Until: 2027-12-15`
        );

        console.log('Certificate verified:', {
            verificationCode,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Verify certificate error:', error);
        showError('Failed to verify certificate');
    }
}

/**
 * Share certificate
 */
function shareCertificate(certificateId) {
    try {
        const shareMessage = `Check out my certificate! Certificate ID: ${certificateId}\n\nVerify it at: ${window.location.origin}/certificates/verify`;
        
        // Try using native share API if available
        if (navigator.share) {
            navigator.share({
                title: 'My Course Certificate',
                text: shareMessage,
                url: window.location.href
            });
        } else {
            // Fallback: Copy to clipboard
            const text = `${shareMessage}`;
            navigator.clipboard.writeText(text).then(() => {
                showSuccess('Certificate link copied to clipboard!');
            }).catch(() => {
                showWarning('Share feature not available');
            });
        }

        console.log('Share certificate:', certificateId);

    } catch (error) {
        console.error('Share certificate error:', error);
        showError('Failed to share certificate');
    }
}

/**
 * Show error message
 */
function showError(message) {
    const errorContainer = document.getElementById('errorContainer');
    const errorMessage = document.getElementById('errorMessage');
    
    if (errorContainer && errorMessage) {
        errorMessage.textContent = message;
        errorContainer.style.display = 'flex';
        setTimeout(() => closeAlert(), 5000);
    }
}

/**
 * Show success message
 */
function showSuccess(message) {
    const successContainer = document.getElementById('successContainer');
    const successMessage = document.getElementById('successMessage');
    
    if (successContainer && successMessage) {
        successMessage.textContent = message;
        successContainer.style.display = 'flex';
        setTimeout(() => closeAlert('success'), 3000);
    }
}

/**
 * Show warning message
 */
function showWarning(message) {
    const warningContainer = document.getElementById('warningContainer');
    if (!warningContainer) {
        showSuccess(message); // Fallback
        return;
    }
    const warningMessage = document.getElementById('warningMessage');
    
    if (warningContainer && warningMessage) {
        warningMessage.textContent = message;
        warningContainer.style.display = 'flex';
        setTimeout(() => closeAlert('warning'), 4000);
    }
}

/**
 * Close alert messages
 */
function closeAlert(type = 'error') {
    const containers = {
        'error': 'errorContainer',
        'success': 'successContainer',
        'warning': 'warningContainer'
    };

    const container = document.getElementById(containers[type]);
    if (container) {
        container.style.display = 'none';
    }
}
