import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Evento } from './eventos/entities/evento.entity';
import { EventosController } from './eventos/eventos.controller';
import { EventosService } from './eventos/eventos.service';

const env = (globalThis as typeof globalThis & {
  process?: { env?: Record<string, string | undefined> };
}).process?.env ?? {};

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: env.DB_HOST || 'postgres',
      port: Number(env.DB_PORT || 5432),
      username: env.DB_USER || 'postgres',
      password: env.DB_PASSWORD || 'postgres123',
      database: env.DB_NAME || 'restaurante_db',
      entities: [Evento],
      synchronize: (env.DB_SYNC || 'true') === 'true',
    }),
    TypeOrmModule.forFeature([Evento]),
  ],
  controllers: [EventosController],
  providers: [EventosService],
})
export class AppModule {}