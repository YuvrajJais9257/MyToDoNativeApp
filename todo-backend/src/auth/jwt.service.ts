import { Injectable } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

export interface AccessTokenPayload {
  sub: string; // user ID
  email: string;
  iat: number;
  exp: number;
}

export interface RefreshTokenPayload {
  sub: string; // user ID
  tokenId: string; // unique identifier for rotation
  iat: number;
  exp: number;
}

@Injectable()
export class JwtService {
  constructor(
    private readonly nestJwtService: NestJwtService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Generate access token with 15-30 minute expiration
   */
  generateAccessToken(userId: string, email: string): string {
    const payload: Omit<AccessTokenPayload, 'iat' | 'exp'> = {
      sub: userId,
      email,
    };

    return this.nestJwtService.sign(payload, {
      secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
      expiresIn: '30m', // 30 minutes
    });
  }

  /**
   * Generate refresh token with 7-30 day expiration
   */
  generateRefreshToken(userId: string): string {
    const tokenId = this.generateTokenId();
    const payload: Omit<RefreshTokenPayload, 'iat' | 'exp'> = {
      sub: userId,
      tokenId,
    };

    return this.nestJwtService.sign(payload, {
      secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      expiresIn: '7d', // 7 days
    });
  }

  /**
   * Validate and decode access token
   */
  validateAccessToken(token: string): AccessTokenPayload {
    try {
      return this.nestJwtService.verify(token, {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
      });
    } catch (error) {
      throw new Error('Invalid access token');
    }
  }

  /**
   * Validate and decode refresh token
   */
  validateRefreshToken(token: string): RefreshTokenPayload {
    try {
      return this.nestJwtService.verify(token, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      });
    } catch (error) {
      throw new Error('Invalid refresh token');
    }
  }

  /**
   * Extract token from Authorization header
   */
  extractTokenFromHeader(authHeader: string): string | null {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }
    return authHeader.substring(7);
  }

  /**
   * Generate unique token ID for refresh token rotation
   */
  private generateTokenId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}