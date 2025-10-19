const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export async function apiRequest(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.message || 'Request failed';
    throw new Error(message);
  }
  return data;
}

export const AuthApi = {
  register(payload) {
    return apiRequest('/api/auth/register', { method: 'POST', body: payload });
  },
  login(payload) {
    return apiRequest('/api/auth/login', { method: 'POST', body: payload });
  },
  me(token) {
    return apiRequest('/api/auth/me', { token });
  }
};


