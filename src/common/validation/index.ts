import * as joi from 'joi';


export function joiEntityId(nullable: boolean): joi.NumberSchema {
  let result = joi.number().integer().required();
  if (nullable) result = result.allow(null);
  return result;
}


