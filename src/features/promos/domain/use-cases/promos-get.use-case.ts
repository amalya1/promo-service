import { Inject } from '@nestjs/common';
import { PromoEntity } from '../type';
import { errorNotFound } from '../../../../common/errors/errors.types';
import { EntityId } from '../../../../common/types/entity.types';
import { PromosRepository } from '../repository/promos.repository';


export class PromosGetUseCase {
  constructor(
        @Inject(PromosRepository) private readonly promosRepository: PromosRepository,
  ) {}

  async invoke(promoId: EntityId): Promise<PromoEntity> {
    const promo = await this.promosRepository.getById(promoId);
    if (!promo) throw errorNotFound('Promo code');
    return promo;
  }
}