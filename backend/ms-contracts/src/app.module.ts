import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContractsModule } from './contracts/contracts.module';
import { Contract } from './contracts/entities/contract.entity';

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
      entities: [Contract],
      synchronize: (env.DB_SYNC || 'true') === 'true',
    }),
    ContractsModule,
  ],
})
export class AppModule {}