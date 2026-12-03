import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { ProveedorModule } from './modules/proveedores/proveedor.module';
import { OrdenCompraModule } from './modules/ordenes-compra/orden-compra.module';
import { ProveedorEntity } from './modules/proveedores/entities/proveedor.entity';
import { OrdenCompraEntity } from './modules/ordenes-compra/entities/orden-compra.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'postgres',
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'root123',
      database: process.env.DB_NAME || 'restaurante_db',
      entities: [ProveedorEntity, OrdenCompraEntity],
      synchronize: process.env.DB_SYNC !== 'false',
    }),
    ProveedorModule,
    OrdenCompraModule,
  ],
  controllers: [AppController],
})
export class AppModule {}