import { ActivatePromoInput, ActivationEntity } from '../domain/type';
import { ActivationsRepository } from '../domain/repository/promos-activation.repository';


export class ActivationsRepositoryImpl implements ActivationsRepository {
  constructor() {}

  async createTx(input: ActivatePromoInput, tx: any): Promise<ActivationEntity> {
    const activatedPromo = await tx.promoActivation.create({
      data: {
        promoId: input.promoId,
        email: input.email,
      },
    });
    return this.mapToEntity(activatedPromo );
  }

  private mapToEntity(a: any): ActivationEntity {
    return {
      id: a.id,
      promoId: a.promoId,
      email: a.email,
      createdAt: a.createdAt,
    };
  }
}