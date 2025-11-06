import {
  Controller,
  Get,
  Post,
  Body,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { AppService } from './app.service';
import { ApiResponse, ApiError } from './common/utils';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): ApiResponse<string> {
    const message = this.appService.getHello();
    return ApiResponse.success(message, 'Welcome to Todo API');
  }

  @Get('test-error')
  testError(): never {
    throw ApiError.badRequest('This is a test error', { field: 'test' });
  }

  @Get('test-http-error')
  testHttpError(): never {
    throw new HttpException(
      'This is a test HTTP error',
      HttpStatus.BAD_REQUEST,
    );
  }

  @Post('test-validation')
  testValidation(
    @Body() body: { name?: string },
  ): ApiResponse<{ name?: string }> {
    if (!body.name) {
      throw ApiError.badRequest('Name is required', { field: 'name' });
    }
    return ApiResponse.created(body, 'Data created successfully');
  }
}
