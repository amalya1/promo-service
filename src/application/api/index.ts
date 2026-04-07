import { NestFactory } from '@nestjs/core';
import { AppModule } from './api.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { errorCodesDescriptions } from '../../common/docs/api.docs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Project')
    .setDescription('Project API description \n\n' + errorCodesDescriptions())
    .setVersion('1.0')
    .addTag('promo')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
  console.log('Swagger UI: http://localhost:3000/api');
}
bootstrap();