import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProveedorEntity } from './entities/proveedor.entity';
import { ProveedorService } from './proveedor.service';
import { ProveedorController } from './proveedor.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ProveedorEntity])],
  controllers: [ProveedorController],
  providers: [ProveedorService],
  exports: [TypeOrmModule, ProveedorService],
})
export class ProveedorModule {}