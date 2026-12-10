import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@Injectable()
export class ClienteService {
  private readonly logger = new Logger(ClienteService.name);

  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepo: Repository<Cliente>,
  ) {}

  async findAll() {
    try {
      return await this.clienteRepo.find({
        order: { id: 'ASC' },
      });
    } catch (error: any) {
      this.logger.error(
        `Error en findAll -> code: ${error?.code ?? 'N/A'} | message: ${error?.message}`,
      );
      throw new InternalServerErrorException('Error al consultar clientes');
    }
  }

  async findOne(id: number) {
    const cliente = await this.clienteRepo.findOne({
      where: { id },
    });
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
      email: dto.email ?? null,
      telefono: dto.telefono ?? null,
      notas: dto.notas ?? null,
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

    const actualizado = await this.clienteRepo.save(cliente);

    return {
      mensaje: 'Cliente actualizado correctamente',
      cliente: actualizado,
    };
  }

  async remove(id: number) {
    const cliente = await this.findOne(id);
    await this.clienteRepo.remove(cliente);
    return { mensaje: 'Cliente eliminado correctamente' };
  }
}