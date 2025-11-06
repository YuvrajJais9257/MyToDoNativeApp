import { create } from 'zustand';
import { apiService } from '../services';
import { Task, CreateTaskDto, UpdateTaskDto } from '../types';

interface TaskState {
  tasks: Task[];
  loading: boolean;
  
  // Actions
  fetchTasks: () => Promise<void>;
  createTask: (task: CreateTaskDto) => Promise<void>;
  updateTask: (id: string, updates: UpdateTaskDto) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  setLoading: (loading: boolean) => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  loading: false,

  fetchTasks: async () => {
    try {
      set({ loading: true });
      const tasks = await apiService.getTasks() as Task[];
      set({ tasks, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  createTask: async (taskData: CreateTaskDto) => {
    try {
      set({ loading: true });
      const newTask = await apiService.createTask(taskData) as Task;
      set(state => ({
        tasks: [newTask, ...state.tasks],
        loading: false,
      }));
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  updateTask: async (id: string, updates: UpdateTaskDto) => {
    try {
      const updatedTask = await apiService.updateTask(id, updates) as Task;
      set(state => ({
        tasks: state.tasks.map(task => 
          task._id === id ? updatedTask : task
        ),
      }));
    } catch (error) {
      throw error;
    }
  },

  deleteTask: async (id: string) => {
    try {
      await apiService.deleteTask(id);
      set(state => ({
        tasks: state.tasks.filter(task => task._id !== id),
      }));
    } catch (error) {
      throw error;
    }
  },

  toggleTask: async (id: string) => {
    try {
      const updatedTask = await apiService.toggleTask(id) as Task;
      set(state => ({
        tasks: state.tasks.map(task => 
          task._id === id ? updatedTask : task
        ),
      }));
    } catch (error) {
      throw error;
    }
  },

  setLoading: (loading: boolean) => set({ loading }),
}));