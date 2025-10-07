export const BASE_URL = 'http://192.168.0.203:3000';

export const ENDPOINTS = {
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
  ME: '/auth/me',
  ALL_USERS: '/auth/all-users',
  SAVE_FCM_TOKEN: '/auth/save-fcm-token',

  // TODO ROUTES
  // User
  TODOS: '/todos',
  TODO_DETAIL: (id: string) => `/todos/${id}`,

  // Admin
  ALL_TODOS: '/todos/all-todos',
  ALL_TODO_DETAIL: (id: string) => `/todos/all-todos/${id}`,
};
