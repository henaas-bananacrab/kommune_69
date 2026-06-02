import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/v1';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to all requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle 401 responses
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('authToken');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const userApi = {
    login: (username, password) => api.post('/login', { username, password }),
    register: (username, password, role) => api.post('/register', { username, password, role }),
};

export const incidentApi = {
    getIncidents: () => api.get('/incidents').then((response) => response.data.incidents || []),
    createIncident: (title, description, urgency, section, isActive = 1) =>
        api.post('/incidents', { title, description, urgency, section, isActive }),
    updateIncident: (id, fix, assigned_to, isActive) => api.put(`/incidents/${id}`, { fix, assigned_to, isActive }),
    deleteIncident: (id) => api.delete(`/incidents/${id}`),
    getSections: () => api.get('/sections').then((response) => response.data.sections || []),
};

export default api;