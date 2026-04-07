import { PromoCreateInput, PromoEntity } from '../domain/type';
import { PromosRepository } from '../domain/repository/promos.repository';
import { PrismaService } from '../../prisma/prisma.service';
import { PromoEntityDbData } from './types';
import { EntityId } from '../../../common/types/entity.types';
import { Inject } from '@nestjs/common';


export class PromosRepositoryImpl implements PromosRepository {
  constructor(
      @Inject(PrismaService) private readonly prisma: PrismaService
  ) {}

  async findByCode(code: string): Promise<PromoEntity | null> {
    const promo = await this.prisma.promo.findUnique({
      where: { code },
    });

    if (!promo) return null;

    return this.mapToEntity(promo);
  }

  async add(input: PromoCreateInput): Promise<PromoEntity> {
    const promo = await this.prisma.promo.create({
      data: {
        code: input.code,
        discount: input.discount,
        limit: input.limit,
        expiresAt: input.expiresAt,
      },
    });

    return this.mapToEntity(promo);
  }

  async listWithPagination(limit:number, offset: number): Promise<[PromoEntity[], number]> {
    const [promos, count] = await Promise.all([
      this.prisma.promo.findMany({ take: limit, skip: offset, orderBy: { id: 'asc' } }),
      this.prisma.promo.count()
    ]);

    return [promos.map(this.mapToEntity), count];
  }

  async getById(promoId: EntityId): Promise<PromoEntity | null> {
    const promo = await this.prisma.promo.findUnique({ where: { id: promoId } });
    return promo ? this.mapToEntity(promo) : null;
  }

  async decrementLimitTx(promoId: EntityId, tx: any): Promise<number> {
    const updated = await tx.promo.updateMany({
      where: { id: promoId, limit: { gt: 0 } },
      data: { limit: { decrement: 1 } },
    });
    return updated.count;
  }

  private mapToEntity(promo: NonNullable<PromoEntityDbData>): PromoEntity {
    return {
      id: promo.id,
      code: promo.code,
      discount: promo.discount,
      limit: promo.limit,
      expiresAt: promo.expiresAt,
    };
  }
}