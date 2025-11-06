import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiError } from '../utils/api-error.util';
import { ApiResponse } from '../utils/api-response.util';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status: number;
    let message: string;
    let details: unknown;

    if (exception instanceof ApiError) {
      // Handle our custom ApiError
      status = exception.statusCode;
      message = exception.message;
      details = exception.details;

      this.logError(exception, request);
    } else if (exception instanceof HttpException) {
      // Handle NestJS HttpException
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      message =
        typeof exceptionResponse === 'string'
          ? exceptionResponse
          : ((exceptionResponse as Record<string, unknown>)
              .message as string) || 'An error occurred';
      details =
        typeof exceptionResponse === 'object' ? exceptionResponse : undefined;
    } else {
      // Handle unexpected errors
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Internal server error';
      details = undefined;

      this.logError(exception as Error, request);
    }

    const errorResponse = ApiResponse.error(message, status, details);
    response.status(status).json(errorResponse);
  }

  private logError(error: Error, request: Request): void {
    const { method, url, body, query, params } = request;

    this.logger.error(`${method} ${url} - ${error.message}`, {
      error: error.message,
      stack: error.stack,
      body,
      query,
      params,
      timestamp: new Date().toISOString(),
    });
  }
}
