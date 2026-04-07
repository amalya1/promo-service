import { ActivatePromoInput, ActivationEntity } from '../type';


export abstract class ActivationsRepository {
    abstract createTx(input: ActivatePromoInput, tx: any): Promise<ActivationEntity>;
}
