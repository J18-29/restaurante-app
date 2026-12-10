import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProveedorEntity } from './entities/proveedor.entity';
import { CreateProveedorDto } from './dto/crear-proveedor.dto';
import { ActualizarProveedorDto } from './dto/actualizar-proveedor.dto';

@Injectable()
export class ProveedorService {
  constructor(
    @InjectRepository(ProveedorEntity)
    private readonly proveedorRepository: Repository<ProveedorEntity>,
  ) {}

  async crear(dto: CreateProveedorDto): Promise<ProveedorEntity> {
    const proveedor = this.proveedorRepository.create({
      nombre: dto.nombre,
      contacto: dto.contacto ?? null,
      telefono: dto.telefono ?? null,
      email: dto.email ?? null,
      direccion: dto.direccion ?? null,
      cif: dto.cif ?? null,
      notas: dto.notas ?? null,
      activo: dto.activo ?? true,
    });
    return this.proveedorRepository.save(proveedor);
  }

  async listar(): Promise<ProveedorEntity[]> {
    return this.proveedorRepository.find({
      order: { id: 'ASC' },
    });
  }

  async buscarPorId(id: number): Promise<ProveedorEntity> {
    const proveedor = await this.proveedorRepository.findOne({ where: { id } });
    if (!proveedor) {
      throw new NotFoundException(`Proveedor con id ${id} no encontrado`);
    }
    return proveedor;
  }

  async actualizar(
    id: number,
    dto: ActualizarProveedorDto,
  ): Promise<ProveedorEntity> {
    const proveedor = await this.buscarPorId(id);
    Object.assign(proveedor, dto);
    return this.proveedorRepository.save(proveedor);
  }

  async eliminar(id: number): Promise<void> {
  const proveedor = await this.buscarPorId(id);
  await this.proveedorRepository.remove(proveedor);
}
}