import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ComandaEntity } from './entities/comanda.entity';
import { ComandaItemEntity } from './entities/comanda-item.entity';
import { MesaModule } from '../mesas/mesa.module';
import { ComandaService } from './comanda.service';
import { ComandaController } from './comanda.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([ComandaEntity, ComandaItemEntity]),
    MesaModule,
  ],
  controllers: [ComandaController],
  providers: [ComandaService],
})
export class ComandaModule {}