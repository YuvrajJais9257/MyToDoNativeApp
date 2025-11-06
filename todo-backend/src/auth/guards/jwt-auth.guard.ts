import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { JwtService } from '../jwt.service';
import { ApiError } from '../../common/utils';

export interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
  };
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw ApiError.unauthorized('Authorization header is required');
    }

    const token = this.jwtService.extractTokenFromHeader(authHeader);
    if (!token) {
      throw ApiError.unauthorized('Invalid authorization header format');
    }

    try {
      const payload = this.jwtService.validateAccessToken(token);
      
      // Add user info to request object
      request.user = {
        id: payload.sub,
        email: payload.email,
      };

      return true;
    } catch (error) {
      throw ApiError.unauthorized('Invalid or expired access token');
    }
  }
}