import { User } from '../types';
import { api, hasRemoteApi } from './api';

type AuthPayload = {
  email: string;
  password: string;
  fullName?: string;
};

type AuthResponse = {
  token: string;
  user: User;
};

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(() => resolve(), ms));

const makeToken = () => `token_${Math.random().toString(36).slice(2, 11)}`;

export const loginUser = async (payload: AuthPayload): Promise<AuthResponse> => {
  if (hasRemoteApi) {
    const response = await api.post<AuthResponse>('/users/login', payload);
    return response.data;
  }

  await delay(450);
  return {
    token: makeToken(),
    user: { email: payload.email, fullName: payload.fullName || 'Cliente' },
  };
};

export const registerUser = async (payload: AuthPayload): Promise<AuthResponse> => {
  if (hasRemoteApi) {
    const response = await api.post<AuthResponse>('/users/register', payload);
    return response.data;
  }

  await delay(550);
  return {
    token: makeToken(),
    user: { email: payload.email, fullName: payload.fullName || 'Usuario' },
  };
};
