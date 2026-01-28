// Home page - Featured courses
document.addEventListener('DOMContentLoaded', async function() {
    await loadFeaturedCourses();
});

async function loadFeaturedCourses() {
    try {
        const response = await fetch(API.COURSES.FEATURED);
        const data = await response.json();
        
        if (response.ok && data.courses) {
            displayFeaturedCourses(data.courses);
        }
    } catch (error) {
        console.error('Error loading featured courses:', error);
    }
}

function displayFeaturedCourses(courses) {
    const container = document.getElementById('featuredCourses');
    if (!container) return;

    container.innerHTML = courses.map(course => `
        <div class="course-card">
            <div class="course-image bg-${getColorClass(course.category)}"></div>
            <h3>${course.title}</h3>
            <p class="instructor">By ${course.instructor?.firstName || 'Instructor'} ${course.instructor?.lastName || ''}</p>
            <div class="course-stats">
                <span>⭐ ${course.rating || 4.5}</span>
                <span>👥 ${course.enrolledStudents?.length || 0} students</span>
            </div>
            <a href="pages/courses.html" class="btn btn-primary">Enroll Now</a>
        </div>
    `).join('');
}

function getColorClass(category) {
    const colors = {
        'web-development': 'purple',
        'data-science': 'blue',
        'design': 'pink',
        'programming': 'green',
        'business': 'orange',
        'other': 'blue'
    };
    return colors[category] || 'blue';
}
