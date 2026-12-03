import './tracing';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = Number(process.env.PORT_EMPLEADOS || process.env.PORT || 3001);
  await app.listen(port);
  console.log(`Microservicio ms-empleados escuchando en http://localhost:${port}`);
}
bootstrap();