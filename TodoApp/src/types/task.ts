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