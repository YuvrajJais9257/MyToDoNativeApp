// API Configuration
export const API_CONFIG = {
  BASE_URL: __DEV__ 
    ? 'http://10.0.2.2:3000' // Android emulator
    : 'https://your-production-api.com',
  TIMEOUT: 10000,
};

// Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: '@todo_app_access_token',
  USER_DATA: '@todo_app_user_data',
  THEME_PREFERENCE: '@todo_app_theme',
};

// Task Priority Levels
export const PRIORITY_LEVELS = [
  { label: 'Low', value: 'Low', color: '#4CAF50' },
  { label: 'Medium', value: 'Medium', color: '#FF9800' },
  { label: 'High', value: 'High', color: '#F44336' },
  { label: 'Critical', value: 'Critical', color: '#9C27B0' },
] as const;

// App Theme Colors
export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  background: '#F5F5F5',
  surface: '#FFFFFF',
  text: '#212121',
  textSecondary: '#757575',
  border: '#E0E0E0',
};

// Screen Names
export const SCREENS = {
  AUTH: {
    LOGIN: 'Login',
    REGISTER: 'Register',
  },
  MAIN: {
    TASK_LIST: 'TaskList',
    CREATE_TASK: 'CreateTask',
    EDIT_TASK: 'EditTask',
  },
} as const;