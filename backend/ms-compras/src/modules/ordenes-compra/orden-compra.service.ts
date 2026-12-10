import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdenCompraEntity } from './entities/orden-compra.entity';
import { ProveedorEntity } from '../proveedores/entities/proveedor.entity';
import { CrearOrdenCompraDto } from './dto/crear-orden-compra.dto';
import { ActualizarOrdenCompraDto } from './dto/actualizar-orden-compra.dto';

@Injectable()
export class OrdenCompraService {
  constructor(
    @InjectRepository(OrdenCompraEntity)
    private readonly ordenCompraRepository: Repository<OrdenCompraEntity>,
    @InjectRepository(ProveedorEntity)
    private readonly proveedorRepository: Repository<ProveedorEntity>,
  ) {}

  async crear(dto: CrearOrdenCompraDto): Promise<OrdenCompraEntity> {
    const proveedor = await this.proveedorRepository.findOne({
      where: { id: dto.supplierId },
    });
    if (!proveedor) {
      throw new NotFoundException(
        `Proveedor con id ${dto.supplierId} no encontrado`,
      );
    }

    const orden = this.ordenCompraRepository.create({
      supplierId: dto.supplierId,
      descripcion: dto.descripcion?.trim() || null,
      costo: dto.costo ?? 0,
    });

    const guardada = await this.ordenCompraRepository.save(orden);
    return this.buscarPorId(guardada.id);
  }

  async listar(): Promise<OrdenCompraEntity[]> {
    return this.ordenCompraRepository.find({
      relations: ['proveedor'],
      order: { id: 'DESC' },
    });
  }

  async buscarPorId(id: number): Promise<OrdenCompraEntity> {
    const orden = await this.ordenCompraRepository.findOne({
      where: { id },
      relations: ['proveedor'],
    });
    if (!orden) {
      throw new NotFoundException(`Orden de compra con id ${id} no encontrada`);
    }
    return orden;
  }

  async actualizar(
    id: number,
    dto: ActualizarOrdenCompraDto,
  ): Promise<OrdenCompraEntity> {
    const orden = await this.buscarPorId(id);

    if (dto.supplierId !== undefined) {
      const proveedor = await this.proveedorRepository.findOne({
        where: { id: dto.supplierId },
      });
      if (!proveedor) {
        throw new NotFoundException(
          `Proveedor con id ${dto.supplierId} no encontrado`,
        );
      }
      orden.supplierId = dto.supplierId;
      (orden as unknown as { proveedor?: unknown }).proveedor = undefined;
    }

    if (dto.descripcion !== undefined) {
      orden.descripcion = dto.descripcion.trim() || null;
    }

    if (dto.costo !== undefined) {
      orden.costo = dto.costo;
    }

    const guardada = await this.ordenCompraRepository.save(orden);
    return this.buscarPorId(guardada.id);
  }

  async eliminar(id: number): Promise<{ deleted: true; id: number }> {
    const orden = await this.buscarPorId(id);
    await this.ordenCompraRepository.remove(orden);
    return { deleted: true, id };
  }
}