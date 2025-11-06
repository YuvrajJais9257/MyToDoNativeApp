import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './task.schema';
import { CreateTaskDto, UpdateTaskDto, QueryTaskDto } from './dto';
import { ApiError } from '../common/utils';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
  ) {}

  /**
   * Create a new task
   */
  async create(userId: string, createTaskDto: CreateTaskDto): Promise<Task> {
    const task = new this.taskModel({
      ...createTaskDto,
      userId,
      completed: false,
    });

    return task.save();
  }

  /**
   * Get all tasks for a user with optional filtering and sorting
   */
  async findAll(userId: string, queryDto: QueryTaskDto): Promise<Task[]> {
    const { completed, priority, sortBy = 'createdAt', sortOrder = 'desc' } = queryDto;

    const filter: any = { userId };
    
    if (completed !== undefined) {
      filter.completed = completed;
    }
    
    if (priority) {
      filter.priority = priority;
    }

    const sortOptions: any = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    return this.taskModel
      .find(filter)
      .sort(sortOptions)
      .exec();
  }

  /**
   * Get a single task by ID
   */
  async findOne(userId: string, taskId: string): Promise<Task> {
    const task = await this.taskModel.findOne({ _id: taskId, userId });
    
    if (!task) {
      throw ApiError.notFound('Task not found');
    }

    return task;
  }

  /**
   * Update a task
   */
  async update(userId: string, taskId: string, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const task = await this.taskModel.findOneAndUpdate(
      { _id: taskId, userId },
      updateTaskDto,
      { new: true, runValidators: true }
    );

    if (!task) {
      throw ApiError.notFound('Task not found');
    }

    return task;
  }

  /**
   * Delete a task
   */
  async remove(userId: string, taskId: string): Promise<void> {
    const result = await this.taskModel.deleteOne({ _id: taskId, userId });

    if (result.deletedCount === 0) {
      throw ApiError.notFound('Task not found');
    }
  }

  /**
   * Toggle task completion status
   */
  async toggleComplete(userId: string, taskId: string): Promise<Task> {
    const task = await this.findOne(userId, taskId);
    
    return this.update(userId, taskId, { completed: !task.completed });
  }
}