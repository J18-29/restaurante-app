import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmpleadoEntity, RolUsuario } from './entities/empleado.entity';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';
import { LoginEmpleadoDto } from './dto/login-empleado.dto';

const ROLES_VALIDOS: RolUsuario[] = ['admin', 'camarero', 'cocinero'];

@Injectable()
export class EmpleadoService {
  constructor(
    @InjectRepository(EmpleadoEntity)
    private readonly empleadoRepo: Repository<EmpleadoEntity>,
  ) {}

  async findAll() {
    return this.empleadoRepo.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number) {
    const empleado = await this.empleadoRepo.findOne({ where: { id } });
    if (!empleado) {
      throw new NotFoundException('Empleado no encontrado');
    }
    return empleado;
  }

  async create(dto: CreateEmpleadoDto) {
    if (!dto.nombre || !dto.email || !dto.password) {
      throw new BadRequestException(
        'Los campos nombre, email y password son obligatorios.',
      );
    }

    const rol: RolUsuario = dto.rol ?? 'camarero';
    if (!ROLES_VALIDOS.includes(rol)) {
      throw new BadRequestException(
        'El rol debe ser admin, camarero o cocinero.',
      );
    }

    const existe = await this.empleadoRepo.findOne({
      where: { email: dto.email },
    });
    if (existe) {
      throw new ConflictException('Ya existe un usuario con ese email.');
    }

    const nuevo = this.empleadoRepo.create({
      nombre: dto.nombre,
      email: dto.email,
      password: dto.password,
      rol,
    });

    const guardado = await this.empleadoRepo.save(nuevo);
    return {
      mensaje: 'Empleado creado correctamente',
      empleado: guardado,
    };
  }

  async update(id: number, dto: UpdateEmpleadoDto) {
    const empleado = await this.empleadoRepo.findOne({ where: { id } });
    if (!empleado) {
      throw new NotFoundException('Empleado no encontrado');
    }

    if (dto.email && dto.email !== empleado.email) {
      const emailEnUso = await this.empleadoRepo.findOne({
        where: { email: dto.email },
      });
      if (emailEnUso) {
        throw new ConflictException('Ya existe un usuario con ese email.');
      }
    }

    if (dto.rol !== undefined && !ROLES_VALIDOS.includes(dto.rol)) {
      throw new BadRequestException(
        'El rol debe ser admin, camarero o cocinero.',
      );
    }

    if (dto.nombre !== undefined) empleado.nombre = dto.nombre;
    if (dto.email !== undefined) empleado.email = dto.email;
    if (dto.rol !== undefined) empleado.rol = dto.rol;
    if (dto.password !== undefined) empleado.password = dto.password;

    const actualizado = await this.empleadoRepo.save(empleado);
    return {
      mensaje: 'Empleado actualizado correctamente',
      empleado: actualizado,
    };
  }

  async login(dto: LoginEmpleadoDto) {
    if (!dto.email || !dto.password) {
      throw new BadRequestException('El email y la contraseña son obligatorios.');
    }

    const empleado = await this.empleadoRepo.findOne({
      where: { email: dto.email },
    });
    if (!empleado || empleado.password !== dto.password) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    return {
      mensaje: 'Inicio de sesión correcto',
      empleado,
    };
  }

  async remove(id: number) {
    const result = await this.empleadoRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Empleado no encontrado');
    }
    return { mensaje: 'Empleado eliminado correctamente' };
  }
}