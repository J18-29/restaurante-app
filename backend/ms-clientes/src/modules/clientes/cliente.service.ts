import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@Injectable()
export class ClienteService {
  private readonly logger = new Logger(ClienteService.name);

  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    try {
      return await this.prisma.cliente.findMany({
        orderBy: { id: 'asc' },
      });
    } catch (error: any) {
      this.logger.error(
        `Error en findAll -> code: ${error?.code ?? 'N/A'} | meta: ${JSON.stringify(error?.meta ?? {})} | message: ${error?.message}`,
      );
      throw new InternalServerErrorException('Error al consultar clientes');
    }
  }

  async findOne(id: number) {
    const cliente = await this.prisma.cliente.findUnique({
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
      const existe = await this.prisma.cliente.findUnique({
        where: { email: dto.email },
      });
      if (existe) {
        throw new ConflictException('Ya existe un cliente con ese email.');
      }
    }

    const guardado = await this.prisma.cliente.create({
      data: {
        nombre: dto.nombre,
        email: dto.email,
        telefono: dto.telefono,
        notas: dto.notas,
        puntos: dto.puntos ?? 0,
      },
    });

    return {
      mensaje: 'Cliente creado correctamente',
      cliente: guardado,
    };
  }

  async update(id: number, dto: UpdateClienteDto) {
    const cliente = await this.findOne(id);

    if (dto.email && dto.email !== cliente.email) {
      const emailEnUso = await this.prisma.cliente.findUnique({
        where: { email: dto.email },
      });
      if (emailEnUso) {
        throw new ConflictException('Ya existe un cliente con ese email.');
      }
    }

    const actualizado = await this.prisma.cliente.update({
      where: { id },
      data: {
        ...(dto.nombre !== undefined && { nombre: dto.nombre }),
        ...(dto.email !== undefined && { email: dto.email }),
        ...(dto.telefono !== undefined && { telefono: dto.telefono }),
        ...(dto.notas !== undefined && { notas: dto.notas }),
        ...(dto.puntos !== undefined && { puntos: dto.puntos }),
      },
    });

    return {
      mensaje: 'Cliente actualizado correctamente',
      cliente: actualizado,
    };
  }

  async remove(id: number) {
    const cliente = await this.findOne(id);
    await this.prisma.cliente.delete({
      where: { id: cliente.id },
    });
    return { mensaje: 'Cliente eliminado correctamente' };
  }
}