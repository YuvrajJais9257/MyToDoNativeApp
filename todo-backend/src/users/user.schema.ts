import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcryptjs';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop({ type: [String], default: [] })
  refreshTokens: string[];

  // Virtual property for password (not stored in database)
  password?: string;

  // Instance methods
  async comparePassword(candidatePassword: string): Promise<boolean> {
    return bcrypt.compare(candidatePassword, this.passwordHash);
  }

  async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return bcrypt.hash(password, saltRounds);
  }

  addRefreshToken(token: string): void {
    this.refreshTokens.push(token);
  }

  removeRefreshToken(token: string): void {
    this.refreshTokens = this.refreshTokens.filter((t) => t !== token);
  }

  clearRefreshTokens(): void {
    this.refreshTokens = [];
  }
}

export const UserSchema = SchemaFactory.createForClass(User);

// Create unique index on email field
UserSchema.index({ email: 1 }, { unique: true });

// Pre-save middleware to hash password
UserSchema.pre<UserDocument>('save', async function (next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password') && !this.password) {
    return next();
  }

  try {
    if (this.password) {
      const saltRounds = 12;
      this.passwordHash = await bcrypt.hash(this.password, saltRounds);
      this.password = undefined; // Remove password from document
    }
    next();
  } catch (error) {
    next(error as Error);
  }
});

// Instance methods
UserSchema.methods.comparePassword = async function (
  this: UserDocument,
  candidatePassword: string,
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.passwordHash);
};

UserSchema.methods.hashPassword = async function (
  this: UserDocument,
  password: string,
): Promise<string> {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
};

UserSchema.methods.addRefreshToken = function (
  this: UserDocument,
  token: string,
): void {
  this.refreshTokens.push(token);
};

UserSchema.methods.removeRefreshToken = function (
  this: UserDocument,
  token: string,
): void {
  this.refreshTokens = this.refreshTokens.filter((t) => t !== token);
};

UserSchema.methods.clearRefreshTokens = function (this: UserDocument): void {
  this.refreshTokens = [];
};
