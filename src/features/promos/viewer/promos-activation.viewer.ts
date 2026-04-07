import { ActivationEntity, PromoEntity } from '../domain/type';
import { PromoActivationView } from './type';


export class PromosActivationViewer {
  constructor() { }

  async view(promo: PromoEntity, activation: ActivationEntity): Promise<PromoActivationView> {
    return {
      id: promo.id,
      code: promo.code,
      discount: promo.discount,
      limit: promo.limit,
      expiresAt: promo.expiresAt,
      email: activation.email,
      activatedAt: activation.createdAt
    };
  }
}
