import { EntityId } from '../../../common/types/entity.types';

export class PromoEntity {
  constructor(
        public id: EntityId,
        public code: string,
        public discount: number,
        public limit: number,
        public expiresAt: Date
  ) {}
}

export type PromoCreateInput = {
    code: string;
    discount: number;
    limit: number;
    expiresAt: Date;
}

export type PromoListInput = {
    limit: number
    offset: number
}

export class ActivationEntity {
  constructor(
        public id: EntityId,
        public promoId: string,
        public email: string,
        public createdAt: Date,
  ) {}
}

export type ActivatePromoInput = {
    promoId: EntityId;
    email: string;
}

export interface PromoActivationData {
    promo: PromoEntity;
    activation: ActivationEntity;
}