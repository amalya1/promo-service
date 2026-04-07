import { ApiResponseOptions, getSchemaPath } from '@nestjs/swagger';
import { Pagination } from '../types/entity.types';

export function ApiPaginationSchema(itemsSchema: string): ApiResponseOptions {
  return {
    schema: {
      allOf: [
        { $ref: getSchemaPath(Pagination) },
        {
          properties: {
            items: {
              type: 'array',
              items: { $ref: itemsSchema },
            },
          },
        },
      ],
    },
  };
}

export function errorCodesDescriptions(): string {
  return `
      --- Possible Errors --- \n
      ForbiddenResponse: { error: 'auth', message: 'Auth errors' } \n
      BadRequestResponse: { error: 'validation', message: 'Validation error' } \n
      NotFoundResponse: { error: 'not_exists', message: 'Entity not found' } \n
      ConflictResponse: { error: 'conflict', message: 'Entity already exists' } \n
      InternalServerErrorResponse: { error: 'internal', message: 'Internal server error' } \n
      InternalServerErrorResponse: { error: 'unknown', message: 'Unknown error' }
    `;
}