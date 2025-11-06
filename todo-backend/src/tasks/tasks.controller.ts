import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  HttpStatus,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto, UpdateTaskDto, QueryTaskDto } from './dto';
import { JwtAuthGuard, CurrentUser } from '../auth';
import { ApiResponse } from '../common/utils';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  async create(
    @CurrentUser() user: { id: string; email: string },
    @Body() createTaskDto: CreateTaskDto,
  ) {
    const task = await this.tasksService.create(user.id, createTaskDto);
    return ApiResponse.success(task, 'Task created successfully', HttpStatus.CREATED);
  }

  @Get()
  async findAll(
    @CurrentUser() user: { id: string; email: string },
    @Query() queryDto: QueryTaskDto,
  ) {
    const tasks = await this.tasksService.findAll(user.id, queryDto);
    return ApiResponse.success(tasks, 'Tasks retrieved successfully');
  }

  @Get(':id')
  async findOne(
    @CurrentUser() user: { id: string; email: string },
    @Param('id') id: string,
  ) {
    const task = await this.tasksService.findOne(user.id, id);
    return ApiResponse.success(task, 'Task retrieved successfully');
  }

  @Patch(':id')
  async update(
    @CurrentUser() user: { id: string; email: string },
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskDto,
  ) {
    const task = await this.tasksService.update(user.id, id, updateTaskDto);
    return ApiResponse.success(task, 'Task updated successfully');
  }

  @Delete(':id')
  async remove(
    @CurrentUser() user: { id: string; email: string },
    @Param('id') id: string,
  ) {
    await this.tasksService.remove(user.id, id);
    return ApiResponse.success(
      { message: 'Task deleted successfully' },
      'Task deleted successfully'
    );
  }

  @Patch(':id/toggle')
  async toggleComplete(
    @CurrentUser() user: { id: string; email: string },
    @Param('id') id: string,
  ) {
    const task = await this.tasksService.toggleComplete(user.id, id);
    return ApiResponse.success(task, 'Task status updated successfully');
  }
}