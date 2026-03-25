// API helper functions for frontend components

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// Generic API request function
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorText = await response.text().catch(() => 'Unknown error');
      throw new Error(errorText || `HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

// Campaign API functions
export const campaignAPI = {
  getAll: () => apiRequest('/campaigns'),
  create: (data) => apiRequest('/campaigns', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id, data) => apiRequest('/campaigns', {
    method: 'PUT',
    body: JSON.stringify({ id, ...data }),
  }),
  delete: (id) => apiRequest(`/campaigns?id=${id}`, {
    method: 'DELETE',
  }),
};

// Contact List API functions
export const contactListAPI = {
  getAll: () => apiRequest('/contact-lists'),
  getById: (id) => apiRequest(`/contact-lists?id=${id}`),
  create: (data) => apiRequest('/contact-lists', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id, data) => apiRequest('/contact-lists', {
    method: 'PUT',
    body: JSON.stringify({ id, ...data }),
  }),
  delete: (id) => apiRequest(`/contact-lists?id=${id}`, {
    method: 'DELETE',
  }),
};

// Template API functions
export const templateAPI = {
  getAll: () => apiRequest('/templates'),
  getById: async (id) => {
    return apiRequest(`/templates?id=${id}`);
  },
  create: (data) => apiRequest('/templates', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id, data) => apiRequest('/templates', {
    method: 'PUT',
    body: JSON.stringify({ id, ...data }),
  }),
  delete: (id) => apiRequest(`/templates?id=${id}`, {
    method: 'DELETE',
  }),
};

// SMTP Records API functions
export const smtpAPI = {
  getAll: () => apiRequest('/smtp-records'),
  getById: async (id) => {
    return apiRequest(`/smtp-records?id=${id}`);
  },
  create: (data) => apiRequest('/smtp-records', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id, data) => apiRequest('/smtp-records', {
    method: 'PUT',
    body: JSON.stringify({ id, ...data }),
  }),
  delete: (id) => apiRequest(`/smtp-records?id=${id}`, {
    method: 'DELETE',
  }),
};

// Database test function
export const testDatabase = () => apiRequest('/db-test');

export default apiRequest;
