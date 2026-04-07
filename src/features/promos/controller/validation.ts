import * as joi from 'joi';
import { ActivationInputBody, PromoCreateInputBody, PromoListInputQuery } from './types';


export const promoCreateInputSchema = joi.object<PromoCreateInputBody>({
  code: joi.string().required().trim(),
  discount: joi.number().required().min(1).max(100),
  limit: joi.number().required().min(1),
  expiresAt: joi.date().required(),
});

export const promoListQuerySchema = joi.object<PromoListInputQuery>({
  limit: joi.number().positive().default(20),
  offset: joi.number().min(0).default(0),
})


export const activationInputSchema = joi.object<ActivationInputBody>({
  email: joi.string().email().required().lowercase().trim()
});