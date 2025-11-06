import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../users/user.schema';
import { JwtService, RefreshTokenPayload } from './jwt.service';
import { TokenBlacklistService } from './token-blacklist.service';
import { ApiError } from '../common/utils';

@Injectable()
export class TokenRotationService {
  private refreshingTokens = new Map<string, Promise<string>>();

  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private readonly jwtService: JwtService,
    private readonly tokenBlacklistService: TokenBlacklistService,
  ) {}

  /**
   * Rotate refresh token for enhanced security
   */
  async rotateRefreshToken(oldRefreshToken: string): Promise<{
    accessToken: string;
    refreshToken: string;
    user: { id: string; email: string };
  }> {
    try {
      // Validate the old refresh token
      const payload = this.jwtService.validateRefreshToken(oldRefreshToken);
      
      // Check if token is blacklisted
      if (this.tokenBlacklistService.isTokenBlacklisted(payload.tokenId)) {
        throw ApiError.unauthorized('Refresh token has been revoked');
      }

      // Find user and validate refresh token exists
      const user = await this.userModel.findById(payload.sub);
      if (!user) {
        throw ApiError.unauthorized('User not found');
      }

      // Check if refresh token exists in user's token array
      if (!user.refreshTokens.includes(oldRefreshToken)) {
        throw ApiError.unauthorized('Invalid refresh token');
      }

      // Generate new tokens
      const userId = String(user._id);
      const newAccessToken = this.jwtService.generateAccessToken(userId, user.email);
      const newRefreshToken = this.jwtService.generateRefreshToken(userId);

      // Update user's refresh tokens (remove old, add new)
      await this.userModel.findByIdAndUpdate(user._id, {
        $pull: { refreshTokens: oldRefreshToken },
        $push: { refreshTokens: newRefreshToken },
      });

      // Blacklist the old refresh token
      this.tokenBlacklistService.blacklistToken(payload.tokenId);

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        user: {
          id: userId,
          email: user.email,
        },
      };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw ApiError.unauthorized('Invalid refresh token');
    }
  }

  /**
   * Handle concurrent refresh requests for the same user
   */
  async handleConcurrentRefresh(userId: string, refreshToken: string): Promise<{
    accessToken: string;
    refreshToken: string;
    user: { id: string; email: string };
  }> {
    const refreshKey = `${userId}:${refreshToken}`;
    
    // Check if there's already a refresh in progress for this token
    if (this.refreshingTokens.has(refreshKey)) {
      // Wait for the existing refresh to complete
      const newAccessToken = await this.refreshingTokens.get(refreshKey);
      
      if (!newAccessToken) {
        throw ApiError.unauthorized('Token refresh failed');
      }
      
      // Find the user to return user info
      const user = await this.userModel.findById(userId);
      if (!user) {
        throw ApiError.unauthorized('User not found');
      }

      return {
        accessToken: newAccessToken,
        refreshToken: refreshToken, // Return the same refresh token
        user: {
          id: String(user._id),
          email: user.email,
        },
      };
    }

    // Start a new refresh process
    const refreshPromise = this.performTokenRefresh(refreshToken);
    this.refreshingTokens.set(refreshKey, refreshPromise.then(result => result.accessToken));

    try {
      const result = await refreshPromise;
      return result;
    } finally {
      // Clean up the concurrent refresh tracking
      this.refreshingTokens.delete(refreshKey);
    }
  }

  /**
   * Invalidate all refresh tokens for a user (logout from all devices)
   */
  async invalidateAllUserTokens(userId: string): Promise<void> {
    const user = await this.userModel.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }

    // Blacklist all existing refresh tokens
    for (const token of user.refreshTokens) {
      try {
        const payload = this.jwtService.validateRefreshToken(token);
        this.tokenBlacklistService.blacklistToken(payload.tokenId);
      } catch (error) {
        // Token might be expired or invalid, continue with others
      }
    }

    // Clear all refresh tokens from user document
    await this.userModel.findByIdAndUpdate(userId, {
      $set: { refreshTokens: [] },
    });
  }

  /**
   * Invalidate specific refresh token (single device logout)
   */
  async invalidateRefreshToken(refreshToken: string): Promise<void> {
    try {
      const payload = this.jwtService.validateRefreshToken(refreshToken);
      
      // Blacklist the token
      this.tokenBlacklistService.blacklistToken(payload.tokenId);

      // Remove from user's refresh tokens array
      await this.userModel.findByIdAndUpdate(payload.sub, {
        $pull: { refreshTokens: refreshToken },
      });
    } catch (error) {
      // Token might be expired or invalid, but we still want to try to remove it
      // This is not an error condition for logout
    }
  }

  private async performTokenRefresh(refreshToken: string): Promise<{
    accessToken: string;
    refreshToken: string;
    user: { id: string; email: string };
  }> {
    return this.rotateRefreshToken(refreshToken);
  }
}