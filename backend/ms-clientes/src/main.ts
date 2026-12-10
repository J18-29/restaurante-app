import './tracing';
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const port = Number(process.env.PORT_CLIENTES || process.env.PORT) || 3002;
  await app.listen(port);
  console.log(`Microservicio escuchando en http://localhost:${port}`);
}

bootstrap();