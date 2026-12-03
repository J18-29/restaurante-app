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

  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
  const port = Number(env?.PORT || env?.PORT_CONTRACTS || 3007);
  await app.listen(port);
  console.log(`ms-contracts escuchando en el puerto ${port}`);
}
bootstrap();