import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('API Objectif Canada')
    .setDescription("Documentation de l'API de gestion des candidats")
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document);

 const port = process.env.PORT || 3001;

await app.listen(port);

console.log(`Serveur démarré sur le port ${port}`);
console.log(`Swagger : /api`);
}

bootstrap();
