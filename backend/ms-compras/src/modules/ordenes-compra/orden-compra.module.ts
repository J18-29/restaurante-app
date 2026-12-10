import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdenCompraEntity } from './entities/orden-compra.entity';
import { ProveedorModule } from '../proveedores/proveedor.module';
import { OrdenCompraService } from './orden-compra.service';
import { OrdenCompraController } from './orden-compra.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([OrdenCompraEntity]),
    ProveedorModule,
  ],
  controllers: [OrdenCompraController],
  providers: [OrdenCompraService],
})
export class OrdenCompraModule {}