import { Module } from '@nestjs/common';
import { PromosRepositoryImpl } from './repository/promos.repository.impl';
import { PromosCreateUseCase } from './domain/use-cases/promos-create.use-case.';
import { PromosRepository } from './domain/repository/promos.repository';
import { PromosActivationViewer } from './viewer/promos-activation.viewer';
import { PromosViewer } from './viewer/promos.viewer';
import { PromosActivateUseCase } from './domain/use-cases/promos-activate.use-case';
import { PromosListUseCase } from './domain/use-cases/promos-list.use-case';
import { PromosGetUseCase } from './domain/use-cases/promos-get.use-case';
import { ActivationsRepository } from './domain/repository/promos-activation.repository';
import { ActivationsRepositoryImpl } from './repository/promos-activation.repository.impl.ts';
import { PromosController } from './controller/promos.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [
    {
      provide: PrismaService,
      useClass: PrismaService,
    },
    {
      provide: PromosRepository,
      useClass: PromosRepositoryImpl
    },
    {
      provide: ActivationsRepository,
      useClass: ActivationsRepositoryImpl
    },
    PromosViewer, PromosActivationViewer,
    PromosCreateUseCase, PromosGetUseCase, PromosListUseCase, PromosActivateUseCase,
  ],
  controllers: [PromosController],
  exports: [],
})
export class PromoModule {}