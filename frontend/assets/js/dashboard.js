/**
 * Dashboard JavaScript
 * Connected to Backend API
 */

document.addEventListener('DOMContentLoaded', async function() {
    try {
        const user = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        
        if (!user || !token) {
            showError('Session expired. Please log in again.');
            setTimeout(() => {
                window.location.href = '../pages/login.html';
            }, 2000);
            return;
        }

        const userData = JSON.parse(user);
        updateUserGreeting(userData);

        // Load all dashboard data
        await loadUserStats(userData._id);
        await loadUserEnrollments(userData._id);
        await loadAssignments(userData._id);
        await loadRecommendedCourses();

        initializeUserDropdown();
        initializeSidebarNavigation();
        initializeLogout();
        initializeHamburgerMenu();

    } catch (error) {
        console.error('Dashboard initialization error:', error);
        showError('Failed to load dashboard. Please refresh the page.');
    }
});

async function loadUserStats(userId) {
    try {
        const response = await fetchWithAuth(API.STATS.BY_STUDENT(userId));
        const data = await response.json();
        
        if (response.ok && data.stats) {
            displayStats(data.stats);
        }
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

function displayStats(stats) {
    const statCards = document.querySelectorAll('.stat-card .stat-number');
    if (statCards.length >= 4) {
        statCards[0].textContent = stats.enrolledCourses || 0;
        statCards[1].textContent = stats.hoursLearned || 0;
        statCards[2].textContent = stats.completedCourses || 0;
        statCards[3].textContent = stats.achievements || 0;
    }
}

async function loadAssignments(userId) {
    try {
        const response = await fetchWithAuth(API.ASSIGNMENTS.BY_STUDENT(userId));
        const data = await response.json();
        
        if (response.ok && data.assignments) {
            displayAssignments(data.assignments.slice(0, 3));
        }
    } catch (error) {
        console.error('Error loading assignments:', error);
    }
}

function displayAssignments(assignments) {
    const container = document.querySelector('.assignments-list');
    if (!container) return;

    if (assignments.length === 0) {
        container.innerHTML = '<p>No upcoming assignments</p>';
        return;
    }

    container.innerHTML = assignments.map(assignment => {
        const dueDate = new Date(assignment.dueDate);
        const daysUntil = Math.ceil((dueDate - new Date()) / (1000 * 60 * 60 * 24));
        
        return `
            <div class="assignment-item">
                <div class="assignment-info">
                    <h3>${assignment.title}</h3>
                    <p class="assignment-course">${assignment.course?.title || 'Course'}</p>
                    <p class="assignment-desc">${assignment.description}</p>
                </div>
                <div class="assignment-meta">
                    <span class="due-date">Due in ${daysUntil} days</span>
                    <span class="badge">Pending</span>
                </div>
            </div>
        `;
    }).join('');
}

async function loadUserEnrollments(userId) {
    try {
        const response = await fetchWithAuth(API.ENROLLMENTS.BY_STUDENT(userId));
        const data = await response.json();
        
        if (response.ok && data.enrollments) {
            displayEnrolledCourses(data.enrollments);
        }
    } catch (error) {
        console.error('Error loading enrollments:', error);
    }
}

async function loadRecommendedCourses() {
    try {
        const response = await fetch(API.COURSES.ALL + '?limit=3');
        const data = await response.json();
        
        if (response.ok && data.courses) {
            displayRecommendedCourses(data.courses);
        }
    } catch (error) {
        console.error('Error loading recommended courses:', error);
    }
}

function displayEnrolledCourses(enrollments) {
    const container = document.querySelector('.ongoing-courses');
    if (!container) return;

    const coursesHTML = enrollments.map(enrollment => `
        <div class="course-item">
            <h3>${enrollment.course?.title || 'Course'}</h3>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${enrollment.progress?.percentageComplete || 0}%"></div>
            </div>
            <p class="progress-text">${enrollment.progress?.percentageComplete || 0}% Complete</p>
            <button class="btn btn-primary">Continue Learning</button>
        </div>
    `).join('');

    container.innerHTML = coursesHTML || '<p>No enrolled courses yet.</p>';
}

function displayRecommendedCourses(courses) {
    const container = document.querySelector('.recommended-courses .courses-grid');
    if (!container) return;

    const coursesHTML = courses.map(course => `
        <div class="course-card" data-course-id="${course._id}">
            <img src="${course.thumbnail || 'https://via.placeholder.com/300x200'}" alt="${course.title}">
            <div class="course-content">
                <h3>${course.title}</h3>
                <p class="instructor">${course.instructor?.firstName || 'Instructor'} ${course.instructor?.lastName || ''}</p>
                <div class="course-stats">
                    <span>⭐ ${course.rating || 4.5}</span>
                    <span>$${course.price}</span>
                </div>
                <button class="btn btn-primary" onclick="handleEnrollFromDashboard(this)">Enroll Now</button>
            </div>
        </div>
    `).join('');

    container.innerHTML = coursesHTML;
}

async function handleEnrollFromDashboard(button) {
    const courseCard = button.closest('.course-card');
    const courseId = courseCard.dataset.courseId;
    const user = JSON.parse(localStorage.getItem('user'));

    try {
        const response = await fetchWithAuth(API.ENROLLMENTS.CREATE, {
            method: 'POST',
            body: JSON.stringify({ studentId: user._id, courseId })
        });

        const data = await response.json();

        if (response.ok) {
            button.textContent = 'Enrolled! ✓';
            button.style.backgroundColor = '#50c878';
            button.disabled = true;
            showSuccess('Successfully enrolled in course!');
            await loadUserEnrollments(user._id);
        } else {
            showError(data.error || 'Enrollment failed');
        }
    } catch (error) {
        console.error('Enrollment error:', error);
        showError('Network error. Please try again.');
    }
}

/**
 * Initialize user dropdown menu
 */
function initializeUserDropdown() {
    try {
        const userAvatar = document.getElementById('userAvatar');
        const dropdownMenu = document.getElementById('dropdownMenu');

        if (!userAvatar || !dropdownMenu) {
            throw new Error('User dropdown elements not found');
        }

        userAvatar.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdownMenu.classList.toggle('active');
        });

        document.addEventListener('click', function(e) {
            if (!e.target.closest('.user-menu')) {
                dropdownMenu.classList.remove('active');
            }
        });
    } catch (error) {
        console.error('User dropdown initialization failed:', error);
        showError('Failed to initialize user menu');
    }
}

/**
 * Initialize sidebar navigation with active state
 */
function initializeSidebarNavigation() {
    try {
        const sidebarLinks = document.querySelectorAll('.dashboard-sidebar a[data-page]');
        const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
        
        if (sidebarLinks.length === 0) {
            throw new Error('Sidebar navigation links not found');
        }

        sidebarLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'dashboard.html')) {
                link.classList.add('active');
            }
            
            // Add click handler with error handling
            link.addEventListener('click', function(e) {
                handleNavigation(e, this);
            });
        });
    } catch (error) {
        console.error('Sidebar navigation initialization failed:', error);
        showWarning('Navigation menu partially unavailable');
    }
}

/**
 * Handle navigation link clicks
 */
function handleNavigation(e, element) {
    try {
        const href = element.getAttribute('href');
        const page = element.getAttribute('data-page');
        
        if (!href) {
            throw new Error('Navigation URL is missing');
        }

        // Remove active class from all links
        document.querySelectorAll('.dashboard-sidebar a').forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to clicked link
        element.classList.add('active');
        
    } catch (error) {
        console.error('Navigation error:', error);
        showError('Failed to navigate. Please try again.');
        e.preventDefault();
    }
}


function initializeLogout() {
    try {
        const logoutBtn = document.querySelector('.logout');
        
        if (!logoutBtn) {
            console.warn('Logout button not found');
            return;
        }

        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            try {
                // User must confirm logout
                if (confirm('Are you sure you want to logout?')) {
                    // Clear user session only on explicit logout
                    localStorage.removeItem('user');
                    
                    console.log('User logged out successfully at:', new Date().toISOString());
                    showSuccess('Logging out...');
                    
                    setTimeout(() => {
                        window.location.href = '../index.html';
                    }, 1000);
                } else {
                    showWarning('Logout cancelled');
                }
            } catch (error) {
                console.error('Logout error:', error);
                showError('Failed to logout. Please try again.');
            }
        });
    } catch (error) {
        console.error('Logout initialization failed:', error);
    }
}

/**
 * Initialize hamburger menu
 */
function initializeHamburgerMenu() {
    try {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                hamburger.classList.toggle('active');
            });

            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', function() {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                });
            });
        }
    } catch (error) {
        console.error('Hamburger menu initialization failed:', error);
    }
}

/**
 * Update user greeting
 */
function updateUserGreeting(user) {
    try {
        const welcomeSection = document.querySelector('.welcome-section');
        if (!welcomeSection) {
            throw new Error('Welcome section not found');
        }

        const firstName = user.firstName || user.name || 'User';
        const greeting = welcomeSection.querySelector('h1');
        
        if (greeting) {
            greeting.textContent = `Welcome back, ${firstName}!`;
        } else {
            throw new Error('Greeting element not found');
        }
    } catch (error) {
        console.error('Update greeting error:', error);
        showWarning('Failed to load user information');
    }
}

/**
 * Show error message
 */
function showError(message) {
    try {
        const errorContainer = document.getElementById('errorContainer');
        const errorMessage = document.getElementById('errorMessage');
        
        if (!errorContainer || !errorMessage) {
            console.error('Error container not found');
            return;
        }

        errorMessage.textContent = message;
        errorContainer.style.display = 'flex';
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            closeAlert();
        }, 5000);
    } catch (error) {
        console.error('Show error failed:', error);
        alert(message);
    }
}

/**
 * Show success message
 */
function showSuccess(message) {
    try {
        const successContainer = document.getElementById('successContainer');
        const successMessage = document.getElementById('successMessage');
        
        if (!successContainer || !successMessage) {
            console.error('Success container not found');
            return;
        }

        successMessage.textContent = message;
        successContainer.style.display = 'flex';
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            closeAlert('success');
        }, 3000);
    } catch (error) {
        console.error('Show success failed:', error);
        alert(message);
    }
}

/**
 * Show warning message
 */
function showWarning(message) {
    try {
        const warningContainer = document.getElementById('warningContainer');
        const warningMessage = document.getElementById('warningMessage');
        
        if (!warningContainer || !warningMessage) {
            console.error('Warning container not found');
            return;
        }

        warningMessage.textContent = message;
        warningContainer.style.display = 'flex';
        
        // Auto-hide after 4 seconds
        setTimeout(() => {
            closeAlert('warning');
        }, 4000);
    } catch (error) {
        console.error('Show warning failed:', error);
        alert(message);
    }
}

/**
 * Close alert messages
 */
function closeAlert(type = 'error') {
    try {
        if (type === 'error') {
            document.getElementById('errorContainer').style.display = 'none';
        } else if (type === 'success') {
            document.getElementById('successContainer').style.display = 'none';
        } else if (type === 'warning') {
            document.getElementById('warningContainer').style.display = 'none';
        }
    } catch (error) {
        console.error('Close alert error:', error);
    }
}
