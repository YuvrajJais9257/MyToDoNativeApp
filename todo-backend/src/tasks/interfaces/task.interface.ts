import { Document, Types } from 'mongoose';
import { Priority } from '../task.schema';

export interface ITask {
  title: string;
  description?: string;
  scheduledAt?: Date;
  deadline?: Date;
  priority: Priority;
  completed: boolean;
  userId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITaskDocument extends ITask, Document {
  isOverdue(): boolean;
  getDaysUntilDeadline(): number | null;
}

export interface ITaskResponse {
  id: string;
  title: string;
  description?: string;
  scheduledAt?: Date;
  deadline?: Date;
  priority: Priority;
  completed: boolean;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  isOverdue?: boolean;
  daysUntilDeadline?: number | null;
}

export interface ITaskQuery {
  completed?: boolean;
  priority?: Priority;
  sortBy?: 'createdAt' | 'deadline' | 'priority' | 'title';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}
