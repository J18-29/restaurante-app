import './tracing';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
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

  const port = Number(process.env.PORT_PRODUCTOS || process.env.PORT || 3003);
  await app.listen(port);
  console.log(`Microservicio ms-productos escuchando en http://localhost:${port}`);
}
bootstrap();