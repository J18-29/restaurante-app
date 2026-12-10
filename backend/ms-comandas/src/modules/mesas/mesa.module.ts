import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MesaEntity } from './entities/mesa.entity';
import { MesaService } from './mesa.service';
import { MesaController } from './mesa.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MesaEntity])],
  controllers: [MesaController],
  providers: [MesaService],
  exports: [TypeOrmModule, MesaService],
})
export class MesaModule {}