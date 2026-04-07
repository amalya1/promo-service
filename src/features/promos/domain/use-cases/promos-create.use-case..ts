import { Inject } from '@nestjs/common';
import { PromoCreateInput, PromoEntity } from '../type';
import { errorConflict, errorValidation } from '../../../../common/errors/errors.types';
import { PromosRepository } from '../repository/promos.repository';


export class PromosCreateUseCase {
  constructor(
        @Inject(PromosRepository) protected promosRepository: PromosRepository
  ) {}

  async invoke(input: PromoCreateInput): Promise<PromoEntity> {
    const existing = await this.promosRepository.findByCode(input.code);
    if (existing) {
      throw errorConflict('Promo code');
    }

    if (new Date(input.expiresAt) < new Date()) {
      throw errorValidation('Expiration date must be in the future');
    }

    return await this.promosRepository.add({ 
      code: input.code,
      discount: input.discount,
      limit: input.limit,
      expiresAt: new Date(input.expiresAt),
    });
  }
}
