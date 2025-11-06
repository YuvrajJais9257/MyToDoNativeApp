import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TaskDocument = Task & Document;

export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical',
}

@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true, trim: true, maxlength: 200 })
  title: string;

  @Prop({ trim: true, maxlength: 1000 })
  description?: string;

  @Prop({ type: Date })
  scheduledAt?: Date;

  @Prop({ type: Date })
  deadline?: Date;

  @Prop({
    type: String,
    enum: Object.values(Priority),
    default: Priority.MEDIUM,
  })
  priority: Priority;

  @Prop({ type: Boolean, default: false })
  completed: boolean;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  userId: Types.ObjectId;

  // Virtual methods
  isOverdue(): boolean {
    if (!this.deadline) return false;
    return new Date() > this.deadline && !this.completed;
  }

  getDaysUntilDeadline(): number | null {
    if (!this.deadline) return null;
    const now = new Date();
    const deadline = new Date(this.deadline);
    const diffTime = deadline.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}

export const TaskSchema = SchemaFactory.createForClass(Task);

// Create compound indexes for efficient querying
TaskSchema.index({ userId: 1, completed: 1 });
TaskSchema.index({ userId: 1, priority: 1 });
TaskSchema.index({ userId: 1, deadline: 1 });
TaskSchema.index({ userId: 1, createdAt: -1 });

// Virtual methods
TaskSchema.methods.isOverdue = function (this: TaskDocument): boolean {
  if (!this.deadline) return false;
  return new Date() > this.deadline && !this.completed;
};

TaskSchema.methods.getDaysUntilDeadline = function (
  this: TaskDocument,
): number | null {
  if (!this.deadline) return null;
  const now = new Date();
  const deadline = new Date(this.deadline);
  const diffTime = deadline.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

// Pre-save validation
TaskSchema.pre<TaskDocument>('save', function (next) {
  // Validate that deadline is not in the past (only for new tasks)
  if (this.isNew && this.deadline && this.deadline < new Date()) {
    const error = new Error('Deadline cannot be in the past');
    return next(error);
  }

  // Validate that scheduledAt is not after deadline
  if (this.scheduledAt && this.deadline && this.scheduledAt > this.deadline) {
    const error = new Error('Scheduled date cannot be after deadline');
    return next(error);
  }

  next();
});
