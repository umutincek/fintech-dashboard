import axios from 'axios';
import { message } from 'antd';
import i18n from '../config/i18n'; 
import axiosRetry from 'axios-retry';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://frontend-case-study.onrender.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// RETRY LOGIC
axiosRetry(api, { 
  retries: 2, // Retry 2 times on failure
  retryDelay: axiosRetry.exponentialDelay, // Rery delay strategy
  retryCondition: (error) => {
    // Rery on network errors or 5xx status codes
    return axiosRetry.isNetworkOrIdempotentRequestError(error) || (error.response?.status ? error.response.status >= 500 : false);
  }
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      message.error(i18n.t('common.error')); 
      return Promise.reject(error);
    }

    const status = error.response.status;

    switch (status) {
      case 400:
        message.error(error.response.data?.message || i18n.t('common.error'));
        break;
      case 401:
        message.warning(i18n.t('auth.sessionExpired')); 
        break;
      case 500:
        message.error(i18n.t('common.serverError')); 
        break;
      default:
        message.error(i18n.t('common.error'));
    }

    return Promise.reject(error);
  }
);

export default api;