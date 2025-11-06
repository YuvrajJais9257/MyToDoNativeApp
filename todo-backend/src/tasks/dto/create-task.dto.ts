import {
  IsString,
  IsOptional,
  IsEnum,
  IsDateString,
  IsNotEmpty,
  MaxLength,
  IsBoolean,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { Priority } from '../task.schema';

export class CreateTaskDto {
  @IsString({ message: 'Title must be a string' })
  @IsNotEmpty({ message: 'Title is required' })
  @MaxLength(200, { message: 'Title cannot exceed 200 characters' })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  title: string;

  @IsOptional()
  @IsString({ message: 'Description must be a string' })
  @MaxLength(1000, { message: 'Description cannot exceed 1000 characters' })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  description?: string;

  @IsOptional()
  @IsDateString(
    {},
    { message: 'Scheduled date must be a valid ISO date string' },
  )
  @Type(() => Date)
  scheduledAt?: Date;

  @IsOptional()
  @IsDateString({}, { message: 'Deadline must be a valid ISO date string' })
  @Type(() => Date)
  deadline?: Date;

  @IsOptional()
  @IsEnum(Priority, {
    message: 'Priority must be one of: Low, Medium, High, Critical',
  })
  priority?: Priority;

  @IsOptional()
  @IsBoolean({ message: 'Completed must be a boolean value' })
  completed?: boolean;
}
