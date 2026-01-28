// Courses Page JavaScript
let allCourses = [];

document.addEventListener('DOMContentLoaded', async function() {
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const searchInput = document.getElementById('searchInput');
    const sortBy = document.getElementById('sortBy');

    // Load courses from backend
    await loadCourses();

    // Update price display
    if (priceRange) {
        priceRange.addEventListener('input', function() {
            priceValue.textContent = this.value;
            updateBackground();
        });

        function updateBackground() {
            const value = (priceRange.value - priceRange.min) / (priceRange.max - priceRange.min) * 100;
            priceRange.style.background = `linear-gradient(to right, var(--primary-color) 0%, var(--primary-color) ${value}%, #ddd ${value}%, #ddd 100%)`;
        }
        updateBackground();
    }

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterCourses();
        });
    }

    // Sort functionality
    if (sortBy) {
        sortBy.addEventListener('change', function() {
            sortCourses(this.value);
        });
    }

    // Filter buttons
    const applyFiltersBtn = document.querySelector('.filter-group .btn-primary');
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', function() {
            filterCourses();
        });
    }

    // Enroll buttons
    document.querySelectorAll('.course-card .btn-primary').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            handleEnroll(this);
        });
    });

    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
});

async function loadCourses() {
    try {
        const response = await fetch(API.COURSES.ALL);
        const data = await response.json();
        
        if (response.ok) {
            allCourses = data.courses;
            displayCourses(allCourses);
        }
    } catch (error) {
        console.error('Error loading courses:', error);
    }
}

function displayCourses(courses) {
    const coursesGrid = document.getElementById('coursesGrid');
    if (!coursesGrid) return;

    coursesGrid.innerHTML = courses.map(course => `
        <div class="course-card" data-course-id="${course._id}">
            <img src="${course.thumbnail || 'https://via.placeholder.com/300x200'}" alt="${course.title}">
            <div class="course-content">
                <span class="course-category">${course.category}</span>
                <h3>${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-stats">
                    <span>⭐ ${course.rating || 4.5}</span>
                    <span>👥 ${course.enrolledStudents?.length || 0} students</span>
                    <span>⏱️ ${course.duration || 'N/A'}</span>
                </div>
                <div class="course-footer">
                    <span class="price">$${course.price}</span>
                    <button class="btn btn-primary" onclick="handleEnroll(this)">Enroll Now</button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterCourses() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const courses = document.querySelectorAll('.course-card');

    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
        .map(el => el.value);
    const selectedLevels = Array.from(document.querySelectorAll('input[name="level"]:checked'))
        .map(el => el.value);
    const maxPrice = parseFloat(document.getElementById('priceRange').value);

    courses.forEach(course => {
        let show = true;

        // Search filter
        const courseTitle = course.querySelector('h3').textContent.toLowerCase();
        const courseDesc = course.querySelector('.course-description')?.textContent.toLowerCase() || '';
        if (searchTerm && !courseTitle.includes(searchTerm) && !courseDesc.includes(searchTerm)) {
            show = false;
        }

        // Category filter (if implemented)
        // Level filter (if implemented)
        // Price filter (if implemented)

        course.style.display = show ? 'block' : 'none';
    });
}

function sortCourses(sortBy) {
    const coursesGrid = document.getElementById('coursesGrid');
    const courses = Array.from(coursesGrid.querySelectorAll('.course-card'));

    const sortedCourses = courses.sort((a, b) => {
        switch(sortBy) {
            case 'rating':
                const ratingA = parseFloat(a.querySelector('.course-stats').textContent) || 0;
                const ratingB = parseFloat(b.querySelector('.course-stats').textContent) || 0;
                return ratingB - ratingA;
            case 'newest':
                return 0; // Would need date data
            case 'price-low':
                const priceA = parseFloat(a.querySelector('.price').textContent) || 0;
                const priceB = parseFloat(b.querySelector('.price').textContent) || 0;
                return priceA - priceB;
            case 'price-high':
                const priceAH = parseFloat(a.querySelector('.price').textContent) || 0;
                const priceBH = parseFloat(b.querySelector('.price').textContent) || 0;
                return priceBH - priceAH;
            default:
                return 0;
        }
    });

    // Re-arrange DOM
    sortedCourses.forEach(course => {
        coursesGrid.appendChild(course);
    });
}

async function handleEnroll(button) {
    const courseCard = button.closest('.course-card');
    const courseId = courseCard.dataset.courseId;
    const courseTitle = courseCard.querySelector('h3').textContent;
    
    const user = localStorage.getItem('user');
    if (!user) {
        alert('Please login to enroll in a course');
        window.location.href = 'login.html';
        return;
    }

    const userData = JSON.parse(user);

    try {
        const response = await fetchWithAuth(API.ENROLLMENTS.CREATE, {
            method: 'POST',
            body: JSON.stringify({ studentId: userData._id, courseId })
        });

        const data = await response.json();

        if (response.ok) {
            button.textContent = 'Enrolled! ✓';
            button.style.backgroundColor = '#50c878';
            button.disabled = true;
            alert('You have successfully enrolled in: ' + courseTitle);
        } else {
            alert(data.error || 'Enrollment failed');
        }
    } catch (error) {
        console.error('Enrollment error:', error);
        alert('Network error. Please try again.');
    }
}

// Pagination
document.querySelectorAll('.btn-page').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.btn-page').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});
