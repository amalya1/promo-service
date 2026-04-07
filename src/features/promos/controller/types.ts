import { ApiProperty } from '@nestjs/swagger';
import { PromoCreateInput } from '../domain/type';


export abstract class PromoCreateInputBody implements PromoCreateInput {
    @ApiProperty()
    abstract code: string;
    @ApiProperty()
    abstract discount: number;
    @ApiProperty()
    abstract limit: number;
    @ApiProperty({ type: 'string', format: 'date' })
    abstract expiresAt: Date;
}

export abstract class PromoListInputQuery {
    @ApiProperty({ required: false, default: 20 })
    abstract limit: number;
    @ApiProperty({ required: false, default: 0 })
    abstract offset: number;
}

export abstract class ActivationInputBody {
    @ApiProperty({ type: 'string', required: true })
    abstract email: string;
}

