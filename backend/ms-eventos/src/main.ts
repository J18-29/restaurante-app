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
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = Number(
    (globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } }).process?.env?.PORT || 3006,
  );
  await app.listen(port);
  console.log(`ms-eventos escuchando en el puerto ${port}`);
}
bootstrap();