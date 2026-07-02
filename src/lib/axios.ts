import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8200/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor for attaching auth token
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    const orgId = localStorage.getItem('organization_id');
    if (orgId) {
      config.headers['X-Organization-ID'] = orgId;
    }
  }
  return config;
});
