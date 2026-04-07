import { HttpStatus } from '@nestjs/common/enums/http-status.enum';

export enum ApiErrorCode {
    Validation = 'validation',
    NotFound = 'not_exists',
    Conflict = 'conflict',
    Internal = 'internal'
}

export class ApiError extends Error {

  code: ApiErrorCode;
  status: HttpStatus;
  timestamp: Date;

  constructor(status: number, code: ApiErrorCode, message: string) {
    super(message);
    this.code = code;
    this.status = status;
    this.timestamp = new Date();
  }
}

export function errorInternal(error: Error): ApiError {
  const result = new ApiError(HttpStatus.INTERNAL_SERVER_ERROR, ApiErrorCode.Internal, error.message);
  result.stack = error.stack;
  return result;
}

export function errorValidation(message: string): ApiError {
  return new ApiError(HttpStatus.BAD_REQUEST, ApiErrorCode.Validation, message);
}

export function errorNotFound(entity: string): ApiError {
  return new ApiError(HttpStatus.NOT_FOUND, ApiErrorCode.NotFound, `${entity} not found`);
}

export function errorConflict(entity: string): ApiError {
  return new ApiError(HttpStatus.CONFLICT, ApiErrorCode.Conflict, `${entity} already exists`);
}

export function errorConflictCustom(message: string): ApiError {
  return new ApiError(HttpStatus.CONFLICT, ApiErrorCode.Conflict, message);
}