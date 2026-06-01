const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { Accept: 'application/json' };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message = data?.message || 'Request failed';
    throw new Error(message);
  }

  return data;
}

export const api = {
  auth: {
    register: (body) => request('/api/auth/register', { method: 'POST', body }),
    login: (body) => request('/api/auth/login', { method: 'POST', body }),
    me: (token) => request('/api/auth/me', { token }),
  },
  dashboard: {
    get: (token) => request('/api/dashboard', { token }),
  },
  tasks: {
    list: (token, query = '') => request(`/api/tasks${query}`, { token }),
    create: (token, body) => request('/api/tasks', { method: 'POST', token, body }),
    update: (token, id, body) => request(`/api/tasks/${id}`, { method: 'PUT', token, body }),
    remove: (token, id) => request(`/api/tasks/${id}`, { method: 'DELETE', token }),
  },
  assignments: {
    list: (token, query = '') => request(`/api/assignments${query}`, { token }),
    create: (token, body) => request('/api/assignments', { method: 'POST', token, body }),
    update: (token, id, body) => request(`/api/assignments/${id}`, { method: 'PUT', token, body }),
    remove: (token, id) => request(`/api/assignments/${id}`, { method: 'DELETE', token }),
  },
  notes: {
    list: (token, query = '') => request(`/api/notes${query}`, { token }),
    create: (token, body) => request('/api/notes', { method: 'POST', token, body }),
    update: (token, id, body) => request(`/api/notes/${id}`, { method: 'PUT', token, body }),
    remove: (token, id) => request(`/api/notes/${id}`, { method: 'DELETE', token }),
  },
  timetable: {
    list: (token, query = '') => request(`/api/timetable${query}`, { token }),
    create: (token, body) => request('/api/timetable', { method: 'POST', token, body }),
    update: (token, id, body) => request(`/api/timetable/${id}`, { method: 'PUT', token, body }),
    remove: (token, id) => request(`/api/timetable/${id}`, { method: 'DELETE', token }),
  },
  gpa: {
    list: (token, query = '') => request(`/api/gpa${query}`, { token }),
    create: (token, body) => request('/api/gpa', { method: 'POST', token, body }),
    update: (token, id, body) => request(`/api/gpa/${id}`, { method: 'PUT', token, body }),
    remove: (token, id) => request(`/api/gpa/${id}`, { method: 'DELETE', token }),
    summary: (token) => request('/api/gpa/summary', { token }),
  },
  profile: {
    get: (token) => request('/api/profile', { token }),
    update: (token, body) => request('/api/profile', { method: 'PUT', token, body }),
    password: (token, body) => request('/api/profile/password', { method: 'PUT', token, body }),
  },
  admin: {
    users: (token, query = '') => request(`/api/admin/users${query}`, { token }),
    stats: (token) => request('/api/admin/stats', { token }),
    disable: (token, id) => request(`/api/admin/users/${id}/disable`, { method: 'PATCH', token }),
    remove: (token, id) => request(`/api/admin/users/${id}`, { method: 'DELETE', token }),
  },
};

export { API_BASE };
