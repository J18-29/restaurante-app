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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClienteService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let ClienteService = class ClienteService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        return this.prisma.cliente.findMany({
            orderBy: { id: 'asc' },
        });
    }
    async findOne(id) {
        const cliente = await this.prisma.cliente.findUnique({
            where: { id },
        });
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
            const existe = await this.prisma.cliente.findUnique({
                where: { email: dto.email },
            });
            if (existe) {
                throw new common_1.ConflictException('Ya existe un cliente con ese email.');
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
    async update(id, dto) {
        const cliente = await this.findOne(id);
        if (dto.email && dto.email !== cliente.email) {
            const emailEnUso = await this.prisma.cliente.findUnique({
                where: { email: dto.email },
            });
            if (emailEnUso) {
                throw new common_1.ConflictException('Ya existe un cliente con ese email.');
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
    async remove(id) {
        const cliente = await this.findOne(id);
        await this.prisma.cliente.delete({
            where: { id: cliente.id },
        });
        return { mensaje: 'Cliente eliminado correctamente' };
    }
};
exports.ClienteService = ClienteService;
exports.ClienteService = ClienteService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ClienteService);
//# sourceMappingURL=cliente.service.js.map