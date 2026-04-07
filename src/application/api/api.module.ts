import { PromoModule } from '../../features/promos/promo.module';
import { Module } from '@nestjs/common';
import { RequestsErrorFilter } from '../../features/errors/requests.error.filter';
import { APP_FILTER } from '@nestjs/core';

@Module({
  imports: [PromoModule],
  providers: [
    {
      provide: APP_FILTER,
      useClass: RequestsErrorFilter,
    }
  ],
})
export class AppModule {}