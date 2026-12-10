import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MesaEntity, EstadoMesa } from './entities/mesa.entity';
import { CrearMesaDto } from './dto/crear-mesa.dto';

@Injectable()
export class MesaService {
  constructor(
    @InjectRepository(MesaEntity)
    private readonly mesaRepository: Repository<MesaEntity>,
  ) {}

  async crear(dto: CrearMesaDto): Promise<MesaEntity> {
    const mesa = this.mesaRepository.create({
      numero: dto.numero,
      estado: dto.estado ?? 'libre',
    });
    return this.mesaRepository.save(mesa);
  }

  async listar(): Promise<MesaEntity[]> {
    return this.mesaRepository.find({
      order: { id: 'ASC' },
    });
  }

  async buscarPorId(id: number): Promise<MesaEntity> {
    const mesa = await this.mesaRepository.findOne({ where: { id } });
    if (!mesa) {
      throw new NotFoundException(`Mesa con id ${id} no encontrada`);
    }
    return mesa;
  }

  async actualizarEstado(id: number, estado: EstadoMesa): Promise<MesaEntity> {
    const mesa = await this.buscarPorId(id);
    mesa.estado = estado;
    return this.mesaRepository.save(mesa);
  }
}