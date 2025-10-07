import { ENDPOINTS } from '../contants/api';
import api from './apiService';
import AsyncStorage from '@react-native-async-storage/async-storage';


export interface Todo {
  _id: string;
  description: string;
  complete: boolean;
  userId: string;
}

const getAuthHeader = async () => {
  const token = await AsyncStorage.getItem('access_token');
  if (!token) throw new Error('No access token found');
  return { Authorization: `Bearer ${token}` };
};

export const getTodos = async (
  page = 1,
  limit = 10,
  role: 'user' | 'admin' = 'user',
  userId?: string
): Promise<{ data: Todo[]; meta?: any }> => {
  const headers = await getAuthHeader();
  
  let url = role === 'admin' 
    ? `${ENDPOINTS.ALL_TODOS}?page=${page}&limit=${limit}${userId ? `&userId=${userId}` : ''}`
    : `${ENDPOINTS.TODOS}?page=${page}&limit=${limit}`;

  const res = await api.get(url, { headers });
  return res.data;
};

export const createTodo = async (data: { description: string }): Promise<Todo> => {
  const headers = await getAuthHeader();
  const res = await api.post(ENDPOINTS.TODOS, data, { headers });
  return res.data;
};

export const updateTodo = async (
  id: string,
  data: { complete?: boolean; description?: string },
  role: 'user' | 'admin' = 'user'
): Promise<Todo> => {
  const headers = await getAuthHeader();
  const url = role === 'admin' 
    ? ENDPOINTS.ALL_TODO_DETAIL(id) 
    : ENDPOINTS.TODO_DETAIL(id);

  const res = await api.put(url, data, { headers });
  return res.data;
};

export const deleteTodo = async (
  id: string,
  role: 'user' | 'admin' = 'user'
): Promise<void> => {
  const headers = await getAuthHeader();
  const url = role === 'admin' 
    ? ENDPOINTS.ALL_TODO_DETAIL(id) 
    : ENDPOINTS.TODO_DETAIL(id);

  await api.delete(url, { headers });
};
