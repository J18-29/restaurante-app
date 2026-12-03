import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClienteModule } from './modules/clientes/cliente.module';
import { ClienteEntity } from './modules/clientes/entities/cliente.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER || process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres123',
      database: process.env.DB_NAME || process.env.DB_DATABASE || 'restaurante_db',
      entities: [ClienteEntity],
      synchronize: process.env.DB_SYNC !== 'false',
    }),
    ClienteModule,
  ],
})
export class AppModule {}