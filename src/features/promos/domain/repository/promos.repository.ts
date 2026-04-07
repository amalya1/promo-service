import { EntityId } from '../../../../common/types/entity.types';
import { PromoCreateInput, PromoEntity } from '../type';


export abstract class PromosRepository {
    abstract listWithPagination(limit:number, offset: number): Promise<[PromoEntity[], number]>

    abstract add(input: PromoCreateInput): Promise<PromoEntity>

    abstract findByCode(code: string): Promise<PromoEntity | null>

    abstract getById(promoId: EntityId): Promise<PromoEntity | null>

    abstract decrementLimitTx(promoId: EntityId, tx: any): Promise<number>
}
