import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MesaModule } from './modules/mesas/mesa.module';
import { ComandaModule } from './modules/comandas/comanda.module';
import { MesaEntity } from './modules/mesas/entities/mesa.entity';
import { ComandaEntity } from './modules/comandas/entities/comanda.entity';
import { ComandaItemEntity } from './modules/comandas/entities/comanda-item.entity';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER || process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres123',
      database: process.env.DB_NAME || process.env.DB_DATABASE || 'restaurante_db',
      entities: [MesaEntity, ComandaEntity, ComandaItemEntity],
      synchronize: process.env.DB_SYNC !== 'false',
    }),
    MesaModule,
    ComandaModule,
  
  ],
})
export class AppModule {}