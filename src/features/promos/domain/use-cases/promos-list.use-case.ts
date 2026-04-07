import { Inject } from '@nestjs/common';
import { PromoEntity, PromoListInput } from '../type';
import { PromosRepository } from '../repository/promos.repository';


export class PromosListUseCase {
  constructor(@Inject(PromosRepository) private readonly promosRepository: PromosRepository) {}

  async invoke(query: PromoListInput): Promise<[PromoEntity[], number]> {
    const { limit, offset } = query;
    return this.promosRepository.listWithPagination(limit, offset);
  }
}