import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClienteEntity } from './entities/cliente.entity';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(ClienteEntity)
    private readonly clienteRepo: Repository<ClienteEntity>,
  ) {}

  async findAll() {
    return this.clienteRepo.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number) {
    const cliente = await this.clienteRepo.findOne({ where: { id } });
    if (!cliente) {
      throw new NotFoundException('Cliente no encontrado');
    }
    return cliente;
  }

  async create(dto: CreateClienteDto) {
    if (!dto.nombre) {
      throw new BadRequestException('El campo nombre es obligatorio.');
    }

    if (dto.email) {
      const existe = await this.clienteRepo.findOne({
        where: { email: dto.email },
      });
      if (existe) {
        throw new ConflictException('Ya existe un cliente con ese email.');
      }
    }

    const nuevo = this.clienteRepo.create({
      nombre: dto.nombre,
      email: dto.email,
      telefono: dto.telefono,
      notas: dto.notas,
      puntos: dto.puntos ?? 0,
    });

    const guardado = await this.clienteRepo.save(nuevo);
    return {
      mensaje: 'Cliente creado correctamente',
      cliente: guardado,
    };
  }

  async update(id: number, dto: UpdateClienteDto) {
    const cliente = await this.findOne(id);

    if (dto.email && dto.email !== cliente.email) {
      const emailEnUso = await this.clienteRepo.findOne({
        where: { email: dto.email },
      });
      if (emailEnUso) {
        throw new ConflictException('Ya existe un cliente con ese email.');
      }
    }

    if (dto.nombre !== undefined) cliente.nombre = dto.nombre;
    if (dto.email !== undefined) cliente.email = dto.email;
    if (dto.telefono !== undefined) cliente.telefono = dto.telefono;
    if (dto.notas !== undefined) cliente.notas = dto.notas;
    if (dto.puntos !== undefined) cliente.puntos = dto.puntos;

    await this.clienteRepo.save(cliente);
    return {
      mensaje: 'Cliente actualizado correctamente',
      cliente,
    };
  }

  async remove(id: number) {
    const result = await this.clienteRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Cliente no encontrado');
    }
    return { mensaje: 'Cliente eliminado correctamente' };
  }
}