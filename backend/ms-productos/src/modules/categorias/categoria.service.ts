import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoriaEntity } from './entities/categoria.entity';
import { CrearCategoriaDto } from './dto/crear-categoria.dto';
import { ActualizarCategoriaDto } from './dto/actualizar-categoria.dto';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(CategoriaEntity)
    private readonly categoriaRepository: Repository<CategoriaEntity>,
  ) {}

  async crear(dto: CrearCategoriaDto): Promise<CategoriaEntity> {
    const categoria = this.categoriaRepository.create({
      nombre: dto.nombre,
      descripcion: dto.descripcion ?? null,
    });
    return this.categoriaRepository.save(categoria);
  }

  async listar(): Promise<CategoriaEntity[]> {
    return this.categoriaRepository.find({
      relations: ['productos'],
      order: { id: 'ASC' },
    });
  }

  async buscarPorId(id: number): Promise<CategoriaEntity> {
    const categoria = await this.categoriaRepository.findOne({
      where: { id },
      relations: ['productos'],
    });
    if (!categoria) {
      throw new NotFoundException(`Categoría con id ${id} no encontrada`);
    }
    return categoria;
  }

  async actualizar(
    id: number,
    dto: ActualizarCategoriaDto,
  ): Promise<CategoriaEntity> {
    const categoria = await this.buscarPorId(id);
    Object.assign(categoria, dto);
    return this.categoriaRepository.save(categoria);
  }
}