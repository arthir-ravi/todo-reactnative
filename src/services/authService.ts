import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './apiService';
import { ENDPOINTS } from '../contants/api';

export type UserRole = 'user' | 'admin';

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token?: string;
  userId?: string;
  role?: UserRole;
  message?: string;
}

export interface User {
  _id: string;
  name: string;
  role: UserRole;
  fcmToken?: string | null;
}

export const registerUser = async (data: RegisterData): Promise<AuthResponse> => {
  const res = await api.post<AuthResponse>(ENDPOINTS.REGISTER, data);
  return res.data;
};

export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
  const res = await api.post<AuthResponse>(ENDPOINTS.LOGIN, data);
  if (res.data.access_token) {
    await AsyncStorage.setItem('access_token', res.data.access_token);
  }
  return res.data;
};

export const getMe = async (): Promise<User> => {
  const res = await api.get<User>(ENDPOINTS.ME);
  return res.data;
};

export const getAllUsers = async (): Promise<User[]> => {
  const res = await api.get<User[]>(ENDPOINTS.ALL_USERS);
  return res.data.filter(u => u.role === 'user');
};

export const saveFcmToken = async (fcmToken: string | null) => {
  const res = await api.post(ENDPOINTS.SAVE_FCM_TOKEN, { fcmToken });
  if (res.data.success) {
    await AsyncStorage.setItem('fcm_token', fcmToken || '');
  }
  return res.data;
};
