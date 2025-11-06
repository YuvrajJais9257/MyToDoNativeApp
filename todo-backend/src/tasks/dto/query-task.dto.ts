import {
  IsOptional,
  IsEnum,
  IsBoolean,
  IsString,
  Min,
  Max,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { Priority } from '../task.schema';

export class QueryTaskDto {
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean({ message: 'Completed must be a boolean value' })
  completed?: boolean;

  @IsOptional()
  @IsEnum(Priority, {
    message: 'Priority must be one of: Low, Medium, High, Critical',
  })
  priority?: Priority;

  @IsOptional()
  @IsString({ message: 'SortBy must be a string' })
  @IsEnum(['createdAt', 'deadline', 'priority', 'title'], {
    message: 'SortBy must be one of: createdAt, deadline, priority, title',
  })
  sortBy?: 'createdAt' | 'deadline' | 'priority' | 'title';

  @IsOptional()
  @IsString({ message: 'SortOrder must be a string' })
  @IsEnum(['asc', 'desc'], { message: 'SortOrder must be either asc or desc' })
  sortOrder?: 'asc' | 'desc';

  @IsOptional()
  @Type(() => Number)
  @Min(1, { message: 'Page must be at least 1' })
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @Min(1, { message: 'Limit must be at least 1' })
  @Max(100, { message: 'Limit cannot exceed 100' })
  limit?: number;
}
