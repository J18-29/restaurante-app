import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ComandaEntity, EstadoComanda } from './entities/comanda.entity';
import { ComandaItemEntity } from './entities/comanda-item.entity';
import { MesaEntity } from '../mesas/entities/mesa.entity';
import { CrearComandaDto } from './dto/crear-comanda.dto';
import { CrearComandaItemDto } from './dto/crear-comanda-item.dto';

@Injectable()
export class ComandaService {
  constructor(
    @InjectRepository(ComandaEntity)
    private readonly comandaRepository: Repository<ComandaEntity>,
    @InjectRepository(ComandaItemEntity)
    private readonly comandaItemRepository: Repository<ComandaItemEntity>,
    @InjectRepository(MesaEntity)
    private readonly mesaRepository: Repository<MesaEntity>,
  ) {}

  async crear(dto: CrearComandaDto): Promise<ComandaEntity> {
    const mesa = await this.mesaRepository.findOne({
      where: { id: dto.tableId },
    });
    if (!mesa) {
      throw new NotFoundException(`Mesa con id ${dto.tableId} no encontrada`);
    }

    const items = dto.items.map((itemDto) =>
      this.comandaItemRepository.create({
        productId: itemDto.productId,
        cantidad: itemDto.cantidad,
        observaciones: itemDto.observaciones ?? null,
      }),
    );

    const comanda = this.comandaRepository.create({
      tableId: dto.tableId,
      estado: 'pendiente',
      items,
    });

    const guardada = await this.comandaRepository.save(comanda);

    if (mesa.estado !== 'ocupada') {
      mesa.estado = 'ocupada';
      await this.mesaRepository.save(mesa);
    }

    return this.buscarPorId(guardada.id);
  }

  async listar(): Promise<ComandaEntity[]> {
    return this.comandaRepository.find({
      relations: ['items', 'mesa'],
      order: { id: 'DESC' },
    });
  }

  async buscarPorId(id: number): Promise<ComandaEntity> {
    const comanda = await this.comandaRepository.findOne({
      where: { id },
      relations: ['items', 'mesa'],
    });
    if (!comanda) {
      throw new NotFoundException(`Comanda con id ${id} no encontrada`);
    }
    return comanda;
  }

  async agregarItem(
    orderId: number,
    dto: CrearComandaItemDto,
  ): Promise<ComandaEntity> {
    await this.buscarPorId(orderId);

    const nuevoItem = this.comandaItemRepository.create({
      orderId,
      productId: dto.productId,
      cantidad: dto.cantidad,
      observaciones: dto.observaciones ?? null,
    });
    await this.comandaItemRepository.save(nuevoItem);

    return this.buscarPorId(orderId);
  }

  async actualizarEstado(
    id: number,
    estado: EstadoComanda,
  ): Promise<ComandaEntity> {
    const comanda = await this.buscarPorId(id);
    comanda.estado = estado;
    await this.comandaRepository.save(comanda);

    if (estado === 'pagado') {
      const mesa = await this.mesaRepository.findOne({
        where: { id: comanda.tableId },
      });
      if (mesa) {
        mesa.estado = 'libre';
        await this.mesaRepository.save(mesa);
      }
    }

    return this.buscarPorId(id);
  }
}