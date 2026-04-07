import { Body, Controller, Get, HttpCode, HttpStatus, Inject, Param, Post, Query } from '@nestjs/common';
import { ApiExtraModels, ApiOkResponse, ApiOperation, ApiTags, getSchemaPath } from '@nestjs/swagger';
import { pipeValidate } from '../../../common/validation/validation.pipes';
import { activationInputSchema, promoCreateInputSchema, promoListQuerySchema } from './validation';
import { PromoActivationView, PromoView } from '../viewer/type';
import { ActivationInputBody, PromoCreateInputBody, PromoListInputQuery } from './types';
import { PromosViewer } from '../viewer/promos.viewer';
import { PromosCreateUseCase } from '../domain/use-cases/promos-create.use-case.';
import { joiEntityId } from '../../../common/validation';
import { EntityId, Pagination } from '../../../common/types/entity.types';
import { ApiPaginationSchema } from '../../../common/docs/api.docs';
import { PromosGetUseCase } from '../domain/use-cases/promos-get.use-case';
import { PromosListUseCase } from '../domain/use-cases/promos-list.use-case';
import { PromosActivateUseCase } from '../domain/use-cases/promos-activate.use-case';
import { PromosActivationViewer } from '../viewer/promos-activation.viewer';


@ApiExtraModels(PromoView, PromoActivationView, PromoCreateInputBody, ActivationInputBody, PromoListInputQuery)
@ApiTags('promo')
@Controller('promo')
export class PromosController {
  constructor(
        @Inject(PromosViewer) protected readonly promoViewer: PromosViewer,
        @Inject(PromosActivationViewer) protected readonly activationViewer: PromosActivationViewer,
        @Inject(PromosCreateUseCase) protected readonly createUseCase: PromosCreateUseCase ,
        @Inject(PromosGetUseCase) protected readonly getUseCase: PromosGetUseCase ,
        @Inject(PromosListUseCase) protected readonly listUseCase: PromosListUseCase ,
        @Inject(PromosActivateUseCase) protected readonly activateUseCase: PromosActivateUseCase ,
  ) {
  }

    @Post()
    @HttpCode(HttpStatus.OK)
    @ApiOkResponse({ schema: { $ref: getSchemaPath(PromoView) } })
    @ApiOperation({ operationId: 'create-promo', description: 'Create a new promo code.' })
  async create(
        @Body(pipeValidate(promoCreateInputSchema)) body: PromoCreateInputBody,
  ): Promise<PromoView>{
    const promo = await this.createUseCase.invoke(body);
    const [viewed] = await this.promoViewer.view([promo]);
    return viewed;
  }

    @Get()
    @HttpCode(HttpStatus.OK)
    @ApiOkResponse(ApiPaginationSchema(getSchemaPath(PromoView)))
    @ApiOperation({ operationId: 'list-promos', description: 'List all promo codes.' })
    async list(
        @Query(pipeValidate(promoListQuerySchema)) query: PromoListInputQuery,
    ): Promise<Pagination<PromoView>> {
      const [items, count] = await this.listUseCase.invoke(query);
      const viewed = await this.promoViewer.view(items);
      return { count: count, items: viewed }
    }

    @Get(':id')
    @HttpCode(HttpStatus.OK)
    @ApiOkResponse({ schema: { $ref: getSchemaPath(PromoView) } })
    @ApiOperation({ operationId: 'get-promo', description: 'Get promo.' })
    async get(@Param('id', pipeValidate(joiEntityId(false))) promoId: EntityId): Promise<PromoView> {
      const promo = await this.getUseCase.invoke(promoId);
      const [viewed] = await this.promoViewer.view([promo]);
      return viewed;
    }

    @Post(':id/activate')
    @HttpCode(HttpStatus.OK)
    @ApiOkResponse({ schema: { $ref: getSchemaPath(PromoView) } })
    @ApiOperation({ operationId: 'activate-promo', description: 'Activate promo code' })
    async activate(
        @Param('id', pipeValidate(joiEntityId(false))) promoId: EntityId,
        @Body(pipeValidate(activationInputSchema)) body: ActivationInputBody,
    ): Promise<PromoActivationView> {
      const data = await this.activateUseCase.invoke({ promoId, email: body.email });
      return await this.activationViewer.view(data.promo, data.activation);
    }
}
