import { Injectable } from '@nestjs/common';

@Injectable()
export class TokenBlacklistService {
  private blacklistedTokens = new Set<string>();

  /**
   * Add token to blacklist (for logout functionality)
   */
  blacklistToken(tokenId: string): void {
    this.blacklistedTokens.add(tokenId);
  }

  /**
   * Check if token is blacklisted
   */
  isTokenBlacklisted(tokenId: string): boolean {
    return this.blacklistedTokens.has(tokenId);
  }

  /**
   * Clean up expired tokens from blacklist
   * In production, this should be handled by a scheduled job
   */
  cleanupExpiredTokens(): void {
    // For MVP, we'll keep it simple
    // In production, you'd want to store blacklisted tokens with expiration times
    // and clean them up periodically
  }
}