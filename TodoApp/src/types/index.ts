// User related types
export interface User {
  id: string;
  email: string;
  createdAt: Date;
}

// Task related types
export interface Task {
  _id: string;
  title: string;
  description?: string;
  createdAt: string;
  scheduledAt?: string;
  deadline?: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  completed: boolean;
  userId: string;
  updatedAt: string;
}

// API Response types
export interface ApiResponse<T = any> {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
  timestamp: Date;
}

// Authentication types
export interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<string>;
  loading: boolean;
}

// Task management types
export interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  createTask: (task: CreateTaskDto) => Promise<void>;
  updateTask: (id: string, updates: UpdateTaskDto) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleComplete: (id: string) => Promise<void>;
  refreshTasks: () => Promise<void>;
}

// DTO types for API requests
export interface RegisterDto {
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  scheduledAt?: string;
  deadline?: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  scheduledAt?: string;
  deadline?: string;
  priority?: 'Low' | 'Medium' | 'High' | 'Critical';
  completed?: boolean;
}

// Navigation types
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainStackParamList = {
  TaskList: undefined;
  CreateTask: undefined;
  EditTask: { taskId: string };
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};