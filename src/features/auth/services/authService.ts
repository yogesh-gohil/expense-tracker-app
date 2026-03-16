import { AUTH_ENDPOINTS } from '../../../constants/api';
import { api } from '../../../services/api';
import type { AuthResponse, LoginPayload, RegisterPayload } from '../types';

const login = async (payload: LoginPayload) => {
  const { data } = await api.post<AuthResponse>(AUTH_ENDPOINTS.login, payload);
  return data;
};

const register = async (payload: RegisterPayload) => {
  const { name, email, password, passwordConfirmation } = payload;
  const { data } = await api.post<AuthResponse>(AUTH_ENDPOINTS.register, {
    name,
    email,
    password,
    password_confirmation: passwordConfirmation,
  });
  return data;
};

const logout = async () => {
  await api.post(AUTH_ENDPOINTS.logout);
};

const me = async () => {
  const { data } = await api.get<AuthResponse['user']>(AUTH_ENDPOINTS.me);
  return data;
};

export const authService = {
  login,
  register,
  logout,
  me,
};
