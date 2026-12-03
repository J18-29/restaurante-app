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
exports.ClienteService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cliente_entity_1 = require("./entities/cliente.entity");
let ClienteService = class ClienteService {
    constructor(clienteRepo) {
        this.clienteRepo = clienteRepo;
    }
    async findAll() {
        return this.clienteRepo.find({ order: { id: 'ASC' } });
    }
    async findOne(id) {
        const cliente = await this.clienteRepo.findOne({ where: { id } });
        if (!cliente) {
            throw new common_1.NotFoundException('Cliente no encontrado');
        }
        return cliente;
    }
    async create(dto) {
        if (!dto.nombre) {
            throw new common_1.BadRequestException('El campo nombre es obligatorio.');
        }
        if (dto.email) {
            const existe = await this.clienteRepo.findOne({
                where: { email: dto.email },
            });
            if (existe) {
                throw new common_1.ConflictException('Ya existe un cliente con ese email.');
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
    async update(id, dto) {
        const cliente = await this.findOne(id);
        if (dto.email && dto.email !== cliente.email) {
            const emailEnUso = await this.clienteRepo.findOne({
                where: { email: dto.email },
            });
            if (emailEnUso) {
                throw new common_1.ConflictException('Ya existe un cliente con ese email.');
            }
        }
        if (dto.nombre !== undefined)
            cliente.nombre = dto.nombre;
        if (dto.email !== undefined)
            cliente.email = dto.email;
        if (dto.telefono !== undefined)
            cliente.telefono = dto.telefono;
        if (dto.notas !== undefined)
            cliente.notas = dto.notas;
        if (dto.puntos !== undefined)
            cliente.puntos = dto.puntos;
        await this.clienteRepo.save(cliente);
        return {
            mensaje: 'Cliente actualizado correctamente',
            cliente,
        };
    }
    async remove(id) {
        const result = await this.clienteRepo.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException('Cliente no encontrado');
        }
        return { mensaje: 'Cliente eliminado correctamente' };
    }
};
exports.ClienteService = ClienteService;
exports.ClienteService = ClienteService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(cliente_entity_1.ClienteEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ClienteService);
//# sourceMappingURL=cliente.service.js.map