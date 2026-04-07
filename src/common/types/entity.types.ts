import { ApiProperty } from '@nestjs/swagger';


export type EntityId = number

export abstract class Pagination<T> {
    @ApiProperty()
    abstract items: T[];
    @ApiProperty()
    abstract count: number;
}

