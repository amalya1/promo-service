import { PromoEntity } from '../domain/type';
import { PromoView } from './type';


export class PromosViewer {
  constructor() { }

  async view(entities: PromoEntity[]): Promise<PromoView[]> {
    return entities.map(e => {
      return {
        id: e.id,
        code: e.code,
        discount: e.discount,
        limit: e.limit,
        expiresAt: e.expiresAt,
      };
    });
  }
}
