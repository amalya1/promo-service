import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { ApiError, ApiErrorCode, errorInternal } from '../../common/errors/errors.types';

@Catch()
export class RequestsErrorFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {
  }

  catch(exception: Error, host: ArgumentsHost): void {
    const { httpAdapter } = this.httpAdapterHost;

    const ctx = host.switchToHttp();
    if (exception instanceof ApiError) {
      httpAdapter.reply(ctx.getResponse(), apiErrorResponse(exception), exception.status);
    } else if(exception instanceof HttpException) {
      httpAdapter.reply(ctx.getResponse(), exception.getResponse(), exception.getStatus());
    }
    else {
      httpAdapter.reply(ctx.getResponse(), apiErrorResponse(errorInternal(exception)), HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}

function apiErrorResponse(error: ApiError): ApiErrorResponse {
  return {
    code: error.status,
    error: error.code,
    message: error.message,
  }
}

class ApiErrorResponse {
  code: number
  error: ApiErrorCode
  message: string

  constructor(status: number, code: ApiErrorCode, message: string) {
    this.error = code
    this.code = status
    this.message = message
  }

}
