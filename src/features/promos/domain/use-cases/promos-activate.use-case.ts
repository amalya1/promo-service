import { Inject } from '@nestjs/common';
import { ActivatePromoInput, PromoActivationData } from '../type';
import {
  errorConflict,
  errorConflictCustom,
  errorNotFound,
  errorValidation
} from '../../../../common/errors/errors.types';
import { PrismaService } from '../../../prisma/prisma.service';
import { PromosRepository } from '../repository/promos.repository';
import { ActivationsRepository } from '../repository/promos-activation.repository';


export class PromosActivateUseCase {
  constructor(
      @Inject(PrismaService) private readonly prisma: PrismaService,
      @Inject(ActivationsRepository) private readonly activationsRepository: ActivationsRepository,
      @Inject(PromosRepository) private readonly promosRepository: PromosRepository,
  ) {}

  async invoke(input: ActivatePromoInput): Promise<PromoActivationData> {
    const promo = await this.promosRepository.getById(input.promoId);
    if (!promo) throw errorNotFound('Promo code');
    if (promo.expiresAt < new Date()) throw errorValidation('Promo expired');

    try {
      const activation = await this.prisma.$transaction(async (tx: any) => {
        const updatedCount = await this.promosRepository.decrementLimitTx(input.promoId, tx);
        if (updatedCount === 0) throw errorValidation('Promo limit exceeded');

        return await this.activationsRepository.createTx(input, tx);
      });
      const updatedPromo = { ...promo, limit: promo.limit - 1 };

      return { promo: updatedPromo, activation };
    } catch (e: any) {
      if (e.code === 'P2002') throw errorConflictCustom('Promo already activated by this email');
      throw e;
    }
  }
}