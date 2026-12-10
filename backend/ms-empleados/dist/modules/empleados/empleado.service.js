"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmpleadoService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const empleado_entity_1 = require("./entities/empleado.entity");
const ROLES_VALIDOS = ['admin', 'camarero', 'cocinero'];
let EmpleadoService = class EmpleadoService {
    constructor(empleadoRepo) {
        this.empleadoRepo = empleadoRepo;
    }
    async findAll() {
        return this.empleadoRepo.find({ order: { id: 'ASC' } });
    }
    async findOne(id) {
        const empleado = await this.empleadoRepo.findOne({ where: { id } });
        if (!empleado) {
            throw new common_1.NotFoundException('Empleado no encontrado');
        }
        return empleado;
    }
    async create(dto) {
        if (!dto.nombre || !dto.email || !dto.password) {
            throw new common_1.BadRequestException('Los campos nombre, email y password son obligatorios.');
        }
        const rol = dto.rol ?? 'camarero';
        if (!ROLES_VALIDOS.includes(rol)) {
            throw new common_1.BadRequestException('El rol debe ser admin, camarero o cocinero.');
        }
        const existe = await this.empleadoRepo.findOne({
            where: { email: dto.email },
        });
        if (existe) {
            throw new common_1.ConflictException('Ya existe un usuario con ese email.');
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
    async update(id, dto) {
        const empleado = await this.empleadoRepo.findOne({ where: { id } });
        if (!empleado) {
            throw new common_1.NotFoundException('Empleado no encontrado');
        }
        if (dto.email && dto.email !== empleado.email) {
            const emailEnUso = await this.empleadoRepo.findOne({
                where: { email: dto.email },
            });
            if (emailEnUso) {
                throw new common_1.ConflictException('Ya existe un usuario con ese email.');
            }
        }
        if (dto.rol !== undefined && !ROLES_VALIDOS.includes(dto.rol)) {
            throw new common_1.BadRequestException('El rol debe ser admin, camarero o cocinero.');
        }
        if (dto.nombre !== undefined)
            empleado.nombre = dto.nombre;
        if (dto.email !== undefined)
            empleado.email = dto.email;
        if (dto.rol !== undefined)
            empleado.rol = dto.rol;
        if (dto.password !== undefined)
            empleado.password = dto.password;
        const actualizado = await this.empleadoRepo.save(empleado);
        return {
            mensaje: 'Empleado actualizado correctamente',
            empleado: actualizado,
        };
    }
    async login(dto) {
        if (!dto.email || !dto.password) {
            throw new common_1.BadRequestException('El email y la contraseña son obligatorios.');
        }
        const empleado = await this.empleadoRepo.findOne({
            where: { email: dto.email },
        });
        if (!empleado || empleado.password !== dto.password) {
            throw new common_1.UnauthorizedException('Credenciales incorrectas');
        }
        return {
            mensaje: 'Inicio de sesión correcto',
            empleado,
        };
    }
    async remove(id) {
        const result = await this.empleadoRepo.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException('Empleado no encontrado');
        }
        return { mensaje: 'Empleado eliminado correctamente' };
    }
};
exports.EmpleadoService = EmpleadoService;
exports.EmpleadoService = EmpleadoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(empleado_entity_1.EmpleadoEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EmpleadoService);
//# sourceMappingURL=empleado.service.js.map