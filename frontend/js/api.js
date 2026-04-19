const API_URL = 'http://localhost:5000/api';

const api = {
  getToken: () => localStorage.getItem('token'),
  setToken: (token) => localStorage.setItem('token', token),
  clearToken: () => localStorage.removeItem('token'),
  
  getUser: () => JSON.parse(localStorage.getItem('user')),
  setUser: (user) => localStorage.setItem('user', JSON.stringify(user)),
  clearUser: () => localStorage.removeItem('user'),

  async request(endpoint, options = {}) {
    const token = this.getToken();
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };
    
    if (token) {
      headers['x-auth-token'] = token;
    }

    const config = {
      ...options,
      headers
    };

    try {
      const response = await fetch(`${API_URL}${endpoint}`, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.msg || 'Something went wrong');
      }
      return data;
    } catch (err) {
      console.error('API Error:', err);
      throw err;
    }
  },

  auth: {
    login: (credentials) => api.request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
    register: (userData) => api.request('/auth/register', { method: 'POST', body: JSON.stringify(userData) })
  },
  
  requests: {
    getAll: (params) => {
      const query = new URLSearchParams(params).toString();
      return api.request(`/requests?${query}`);
    },
    create: (data) => api.request('/requests', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => api.request(`/requests/${id}`, { method: 'PUT', body: JSON.stringify(data) })
  },

  users: {
    getLeaderboard: () => api.request('/users/leaderboard'),
    getProfile: (id) => api.request(`/users/${id}`)
  },

  ai: {
    suggest: (data) => api.request('/ai/suggest', { method: 'POST', body: JSON.stringify(data) })
  }
};
