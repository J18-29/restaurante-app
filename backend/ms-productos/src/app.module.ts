import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductoModule } from './modules/productos/producto.module';
import { ProductoEntity } from './modules/productos/entities/producto.entity';
import { CategoriaModule } from './modules/categorias/categoria.module';
import { CategoriaEntity } from './modules/categorias/entities/categoria.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER || process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres123',
      database: process.env.DB_NAME || process.env.DB_DATABASE || 'restaurante_db',
      entities: [ProductoEntity, CategoriaEntity],
      synchronize: process.env.DB_SYNC !== 'false',
    }),
    ProductoModule,
    CategoriaModule,
  ],
})
export class AppModule {}