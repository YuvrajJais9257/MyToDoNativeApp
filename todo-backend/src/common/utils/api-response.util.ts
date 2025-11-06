export class ApiResponse<T = unknown> {
  constructor(
    public statusCode: number,
    public success: boolean,
    public message: string,
    public data?: T,
    public timestamp: Date = new Date(),
  ) {}

  static success<T>(
    data: T,
    message: string = 'Success',
    statusCode: number = 200,
  ): ApiResponse<T> {
    return new ApiResponse(statusCode, true, message, data);
  }

  static error(
    message: string,
    statusCode: number = 500,
    data?: unknown,
  ): ApiResponse {
    return new ApiResponse(statusCode, false, message, data);
  }

  // Additional factory methods for common responses
  static created<T>(
    data: T,
    message: string = 'Created successfully',
  ): ApiResponse<T> {
    return new ApiResponse(201, true, message, data);
  }

  static noContent(message: string = 'No content'): ApiResponse {
    return new ApiResponse(204, true, message);
  }
}
