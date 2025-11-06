export class ApiError extends Error {
  public statusCode: number;
  public isOperational: boolean;
  public timestamp: Date;
  public details?: unknown;

  constructor(
    message: string,
    statusCode: number = 500,
    isOperational: boolean = true,
    details?: unknown,
    stack?: string,
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.timestamp = new Date();
    this.details = details;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }

  // Static factory methods for common HTTP errors
  static badRequest(message: string, details?: unknown): ApiError {
    return new ApiError(message, 400, true, details);
  }

  static unauthorized(message: string = 'Unauthorized'): ApiError {
    return new ApiError(message, 401, true);
  }

  static forbidden(message: string = 'Forbidden'): ApiError {
    return new ApiError(message, 403, true);
  }

  static notFound(message: string = 'Resource not found'): ApiError {
    return new ApiError(message, 404, true);
  }

  static conflict(message: string, details?: unknown): ApiError {
    return new ApiError(message, 409, true, details);
  }

  static internal(
    message: string = 'Internal server error',
    details?: unknown,
  ): ApiError {
    return new ApiError(message, 500, false, details);
  }
}
