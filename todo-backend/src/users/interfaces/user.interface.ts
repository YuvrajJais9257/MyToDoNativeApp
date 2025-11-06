import { Document } from 'mongoose';

export interface IUser {
  email: string;
  passwordHash: string;
  refreshTokens: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserDocument extends IUser, Document {
  comparePassword(candidatePassword: string): Promise<boolean>;
  hashPassword(password: string): Promise<string>;
  addRefreshToken(token: string): void;
  removeRefreshToken(token: string): void;
  clearRefreshTokens(): void;
}

export interface IUserResponse {
  id: string;
  email: string;
  createdAt: Date;
}
