import { ApiProperty } from '@nestjs/swagger';

export abstract class PromoView {
    @ApiProperty()
    abstract id: number;
    @ApiProperty()
    abstract code: string;
    @ApiProperty()
    abstract discount: number;
    @ApiProperty()
    abstract limit: number;
    @ApiProperty()
    abstract expiresAt: Date;
}

export abstract class PromoActivationView extends PromoView {
    @ApiProperty({ description: 'Email of the user who activated the promo' })
      email!: string;
    @ApiProperty({ description: 'Date of activation' })
      activatedAt!: Date;
}