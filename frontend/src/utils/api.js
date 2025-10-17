import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
const API = `${BACKEND_URL}/api`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API functions for Solo Level Up System
export const systemAPI = {
  // Submit email for subscription
  submitBetaSignup: async (email) => {
    try {
      const response = await apiClient.post('/subscribe', {
        email: email
      });

      return {
        success: true,
        message: response.data.message || 'Successfully subscribed!',
        data: response.data
      };
    } catch (error) {
      console.error('Subscription error:', error);

      if (error.response?.data) {
        return {
          success: false,
          error: error.response.status === 409 ? 'ALREADY_SUBSCRIBED' : 'SYSTEM_ERROR',
          message: error.response.data.message || 'SYSTEM TEMPORARILY UNAVAILABLE'
        };
      }

      // Network or other errors
      return {
        success: false,
        error: 'NETWORK_ERROR',
        message: 'SYSTEM TEMPORARILY UNAVAILABLE'
      };
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await apiClient.get('/health');
      return {
        success: true,
        message: response.data.status,
        data: response.data
      };
    } catch (error) {
      console.error('Health check failed:', error);
      return {
        success: false,
        error: 'SYSTEM_OFFLINE'
      };
    }
  }
};

export default systemAPI;