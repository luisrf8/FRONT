import axios from 'axios';

const API_BASE_URL = '';

export const hasRemoteApi = Boolean(API_BASE_URL);

export const api = axios.create({
  baseURL: API_BASE_URL || 'http://localhost:3000',
  timeout: 10000,
});
