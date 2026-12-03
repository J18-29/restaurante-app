import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEventoDto } from './dto/create-evento.dto';
import { EstadoEvento, Evento, TipoEvento } from './entities/evento.entity';

@Injectable()
export class EventosService {
  constructor(
    @InjectRepository(Evento)
    private readonly eventoRepo: Repository<Evento>,
  ) {}

  async create(dto: CreateEventoDto): Promise<Evento> {
    const evento = this.eventoRepo.create({
      titulo: dto.titulo,
      descripcion: dto.descripcion ?? null,
      tipo: dto.tipo ?? 'otro',
      fechaInicio: dto.fechaInicio ? new Date(dto.fechaInicio) : new Date(),
      fechaFin: dto.fechaFin ? new Date(dto.fechaFin) : null,
      ubicacion: dto.ubicacion ?? null,
      aforoMaximo: dto.aforoMaximo ?? null,
      precioEntrada: dto.precioEntrada ?? 0,
      publicado: dto.publicado ?? true,
      estado: dto.estado ?? 'programado',
      productId: dto.productId ?? null,
    });
    return this.eventoRepo.save(evento);
  }

  async findAll(filtros?: {
    publicado?: string;
    tipo?: TipoEvento;
  }): Promise<Evento[]> {
    const where: Record<string, unknown> = {};
    if (filtros?.publicado === 'true') where.publicado = true;
    if (filtros?.publicado === 'false') where.publicado = false;
    if (filtros?.tipo) where.tipo = filtros.tipo;

    return this.eventoRepo.find({
      where,
      order: { fechaInicio: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Evento> {
    const evento = await this.eventoRepo.findOne({ where: { id } });
    if (!evento) {
      throw new NotFoundException(`Evento #${id} no encontrado`);
    }
    return evento;
  }

  async updateEstado(id: number, estado: EstadoEvento): Promise<Evento> {
    const evento = await this.findOne(id);
    evento.estado = estado;
    return this.eventoRepo.save(evento);
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const evento = await this.findOne(id);
    await this.eventoRepo.remove(evento);
    return { deleted: true, id };
  }
}