// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

const API = {
    AUTH: {
        REGISTER: `${API_BASE_URL}/auth/register`,
        LOGIN: `${API_BASE_URL}/auth/login`,
        ME: `${API_BASE_URL}/auth/me`,
        REFRESH: `${API_BASE_URL}/auth/refresh-token`
    },
    COURSES: {
        ALL: `${API_BASE_URL}/courses`,
        FEATURED: `${API_BASE_URL}/courses/featured`,
        BY_ID: (id) => `${API_BASE_URL}/courses/${id}`,
        CREATE: `${API_BASE_URL}/courses`,
        UPDATE: (id) => `${API_BASE_URL}/courses/${id}`,
        DELETE: (id) => `${API_BASE_URL}/courses/${id}`
    },
    ENROLLMENTS: {
        ALL: `${API_BASE_URL}/enrollments`,
        BY_STUDENT: (id) => `${API_BASE_URL}/enrollments/student/${id}`,
        CREATE: `${API_BASE_URL}/enrollments`,
        UPDATE: (id) => `${API_BASE_URL}/enrollments/${id}`,
        DELETE: (id) => `${API_BASE_URL}/enrollments/${id}`
    },
    ASSIGNMENTS: {
        ALL: `${API_BASE_URL}/assignments`,
        BY_COURSE: (id) => `${API_BASE_URL}/assignments/course/${id}`,
        BY_STUDENT: (id) => `${API_BASE_URL}/assignments/student/${id}`,
        BY_ID: (id) => `${API_BASE_URL}/assignments/${id}`,
        SUBMIT: (id) => `${API_BASE_URL}/assignments/${id}/submit`,
        GRADE: (id) => `${API_BASE_URL}/assignments/${id}/grade`
    },
    GRADES: {
        ALL: `${API_BASE_URL}/grades`,
        BY_STUDENT: (id) => `${API_BASE_URL}/grades/student/${id}`,
        BY_COURSE: (id) => `${API_BASE_URL}/grades/course/${id}`
    },
    ACHIEVEMENTS: {
        BY_STUDENT: (id) => `${API_BASE_URL}/achievements/student/${id}`
    },
    REVIEWS: {
        BY_COURSE: (id) => `${API_BASE_URL}/reviews/course/${id}`
    },
    STATS: {
        BY_STUDENT: (id) => `${API_BASE_URL}/stats/student/${id}`
    }
};

// Helper function to get auth token
const getAuthToken = () => localStorage.getItem('token');

// Helper function to make authenticated requests
const fetchWithAuth = async (url, options = {}) => {
    const token = getAuthToken();
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };
    
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    const response = await fetch(url, { ...options, headers });
    
    if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/pages/login.html';
        throw new Error('Unauthorized');
    }
    
    return response;
};
