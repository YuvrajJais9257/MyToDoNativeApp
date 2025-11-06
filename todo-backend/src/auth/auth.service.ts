import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User, UserDocument } from '../users/user.schema';
import { JwtService } from './jwt.service';
import { TokenRotationService } from './token-rotation.service';
import { RegisterDto, LoginDto } from './dto';
import { ApiError, ApiResponse } from '../common/utils';

export interface AuthResponse {
  user: {
    id: string;
    email: string;
  };
  accessToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private readonly jwtService: JwtService,
    private readonly tokenRotationService: TokenRotationService,
  ) {}

  /**
   * Register a new user
   */
  async register(registerDto: RegisterDto): Promise<{ response: AuthResponse; refreshToken: string }> {
    const { email, password } = registerDto;

    // Check if user already exists
    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw ApiError.badRequest('User with this email already exists');
    }

    // Hash password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = new this.userModel({
      email,
      passwordHash,
      refreshTokens: [],
    });

    await user.save();

    // Generate tokens
    const userId = String(user._id);
    const accessToken = this.jwtService.generateAccessToken(userId, user.email);
    const refreshToken = this.jwtService.generateRefreshToken(userId);

    // Store refresh token
    user.refreshTokens.push(refreshToken);
    await user.save();

    const authResponse: AuthResponse = {
      user: {
        id: userId,
        email: user.email,
      },
      accessToken,
    };

    return { response: authResponse, refreshToken };
  }

  /**
   * Login user
   */
  async login(loginDto: LoginDto): Promise<{ response: AuthResponse; refreshToken: string }> {
    const { email, password } = loginDto;

    // Find user
    const user = await this.userModel.findOne({ email });
    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    // Generate tokens
    const userId = String(user._id);
    const accessToken = this.jwtService.generateAccessToken(userId, user.email);
    const refreshToken = this.jwtService.generateRefreshToken(userId);

    // Store refresh token
    user.refreshTokens.push(refreshToken);
    await user.save();

    const authResponse: AuthResponse = {
      user: {
        id: userId,
        email: user.email,
      },
      accessToken,
    };

    return { response: authResponse, refreshToken };
  }

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken: string): Promise<{ response: { accessToken: string }; newRefreshToken: string }> {
    const result = await this.tokenRotationService.rotateRefreshToken(refreshToken);
    
    return {
      response: { accessToken: result.accessToken },
      newRefreshToken: result.refreshToken,
    };
  }

  /**
   * Logout user (invalidate refresh token)
   */
  async logout(refreshToken: string): Promise<void> {
    await this.tokenRotationService.invalidateRefreshToken(refreshToken);
  }

  /**
   * Logout from all devices
   */
  async logoutAll(userId: string): Promise<void> {
    await this.tokenRotationService.invalidateAllUserTokens(userId);
  }
}