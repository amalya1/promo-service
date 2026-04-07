import { PipeTransform } from '@nestjs/common';
import { AnySchema } from 'joi';
import { errorValidation } from '../errors/errors.types';


export class JoiValidationPipe<I, O> implements PipeTransform<I, O> {
  constructor(private schema: AnySchema<O>) {
  }

  transform(input: I): O {
    const { value, error } = this.schema.validate(input);
    if (error) throw errorValidation(error.message);
    return value;
  }

}

export function pipeValidate<I, O>(schema: AnySchema<O>): PipeTransform<I, O> {
  return new JoiValidationPipe(schema);
}
