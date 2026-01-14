const API_URL = 'http://localhost:5000/api';

// Auth Helper
const auth = {
    getToken: () => localStorage.getItem('token'),
    getUser: () => JSON.parse(localStorage.getItem('user')),
    setSession: (token, user) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
    },
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login.html';
    },
    checkAuth: () => {
        if (!localStorage.getItem('token')) {
            window.location.href = '/login.html';
        }
    }
};

// API Helper
const api = {
    headers: () => ({
        'Content-Type': 'application/json',
        'x-auth-token': auth.getToken()
    }),

    post: async (endpoint, data) => {
        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: api.headers(),
            body: JSON.stringify(data)
        });
        return res.json();
    },

    get: async (endpoint) => {
        const res = await fetch(`${API_URL}${endpoint}`, {
            headers: api.headers()
        });
        return res.json();
    },

    delete: async (endpoint) => {
        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'DELETE',
            headers: {
                'x-auth-token': auth.getToken()
            }
        });
        return res.json();
    }
};
