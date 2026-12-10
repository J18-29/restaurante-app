import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductoEntity } from './entities/producto.entity';
import { CategoriaEntity } from '../categorias/entities/categoria.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Injectable()
export class ProductoService {
  constructor(
    @InjectRepository(ProductoEntity)
    private readonly productoRepo: Repository<ProductoEntity>,
    @InjectRepository(CategoriaEntity)
    private readonly categoriaRepo: Repository<CategoriaEntity>,
  ) {}

  async findAll() {
    return this.productoRepo.find({
      relations: ['category'],
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number) {
    const producto = await this.productoRepo.findOne({
      where: { id },
      relations: ['category'],
    });
    if (!producto) {
      throw new NotFoundException('Producto no encontrado');
    }
    return producto;
  }

  private async resolverCategoria(
    categoryId?: number,
    categoriaNombre?: string,
  ): Promise<{ category_id?: number; categoria?: string }> {
    let resolvedId = categoryId;
    let resolvedNombre = categoriaNombre;

    if (resolvedId !== undefined && resolvedId !== null) {
      const cat = await this.categoriaRepo.findOne({ where: { id: resolvedId } });
      if (!cat) {
        throw new NotFoundException(`La categoría con id ${resolvedId} no existe`);
      }
      if (!resolvedNombre) {
        resolvedNombre = cat.nombre;
      }
    } else if (resolvedNombre) {
      const cat = await this.categoriaRepo.findOne({
        where: { nombre: resolvedNombre },
      });
      if (cat) {
        resolvedId = cat.id;
      }
    }

    return {
      category_id: resolvedId,
      categoria: resolvedNombre,
    };
  }

  async create(dto: CreateProductoDto) {
    if (!dto.nombre || dto.precio === undefined || dto.precio === null) {
      throw new BadRequestException('Los campos nombre y precio son obligatorios.');
    }

    if (Number(dto.precio) < 0) {
      throw new BadRequestException('El precio no puede ser negativo.');
    }

    const { category_id, categoria } = await this.resolverCategoria(
      dto.category_id,
      dto.categoria,
    );

    const nuevo = this.productoRepo.create({
      nombre: dto.nombre,
      descripcion: dto.descripcion,
      precio: Number(dto.precio),
      disponible: dto.disponible ?? true,
      category_id,
      categoria,
    });

    const guardado = await this.productoRepo.save(nuevo);
    return {
      mensaje: 'Producto creado correctamente',
      producto: guardado,
    };
  }

  async update(id: number, dto: UpdateProductoDto) {
    const producto = await this.findOne(id);

    if (dto.precio !== undefined && Number(dto.precio) < 0) {
      throw new BadRequestException('El precio no puede ser negativo.');
    }

    if (dto.category_id !== undefined || dto.categoria !== undefined) {
      const nextCategoryId =
        dto.category_id !== undefined ? dto.category_id : producto.category_id;
      const nextCategoriaNombre =
        dto.categoria !== undefined ? dto.categoria : undefined;

      const { category_id, categoria } = await this.resolverCategoria(
        nextCategoryId,
        nextCategoriaNombre,
      );
      producto.category_id = category_id;
      producto.categoria = categoria;
    }

    if (dto.nombre !== undefined) producto.nombre = dto.nombre;
    if (dto.descripcion !== undefined) producto.descripcion = dto.descripcion;
    if (dto.precio !== undefined) producto.precio = Number(dto.precio);
    if (dto.disponible !== undefined) producto.disponible = dto.disponible;

    await this.productoRepo.save(producto);
    return {
      mensaje: 'Producto actualizado correctamente',
      producto,
    };
  }

  async remove(id: number) {
    const result = await this.productoRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Producto no encontrado');
    }
    return { mensaje: 'Producto eliminado correctamente' };
  }
}