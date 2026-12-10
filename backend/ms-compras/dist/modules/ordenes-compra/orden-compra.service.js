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
exports.OrdenCompraService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const orden_compra_entity_1 = require("./entities/orden-compra.entity");
const proveedor_entity_1 = require("../proveedores/entities/proveedor.entity");
let OrdenCompraService = class OrdenCompraService {
    constructor(ordenCompraRepository, proveedorRepository) {
        this.ordenCompraRepository = ordenCompraRepository;
        this.proveedorRepository = proveedorRepository;
    }
    async crear(dto) {
        const proveedor = await this.proveedorRepository.findOne({
            where: { id: dto.supplierId },
        });
        if (!proveedor) {
            throw new common_1.NotFoundException(`Proveedor con id ${dto.supplierId} no encontrado`);
        }
        const orden = this.ordenCompraRepository.create({
            supplierId: dto.supplierId,
            descripcion: dto.descripcion?.trim() || null,
            costo: dto.costo ?? 0,
        });
        const guardada = await this.ordenCompraRepository.save(orden);
        return this.buscarPorId(guardada.id);
    }
    async listar() {
        return this.ordenCompraRepository.find({
            relations: ['proveedor'],
            order: { id: 'DESC' },
        });
    }
    async buscarPorId(id) {
        const orden = await this.ordenCompraRepository.findOne({
            where: { id },
            relations: ['proveedor'],
        });
        if (!orden) {
            throw new common_1.NotFoundException(`Orden de compra con id ${id} no encontrada`);
        }
        return orden;
    }
    async actualizar(id, dto) {
        const orden = await this.buscarPorId(id);
        if (dto.supplierId !== undefined) {
            const proveedor = await this.proveedorRepository.findOne({
                where: { id: dto.supplierId },
            });
            if (!proveedor) {
                throw new common_1.NotFoundException(`Proveedor con id ${dto.supplierId} no encontrado`);
            }
            orden.supplierId = dto.supplierId;
            orden.proveedor = undefined;
        }
        if (dto.descripcion !== undefined) {
            orden.descripcion = dto.descripcion.trim() || null;
        }
        if (dto.costo !== undefined) {
            orden.costo = dto.costo;
        }
        const guardada = await this.ordenCompraRepository.save(orden);
        return this.buscarPorId(guardada.id);
    }
    async eliminar(id) {
        const orden = await this.buscarPorId(id);
        await this.ordenCompraRepository.remove(orden);
        return { deleted: true, id };
    }
};
exports.OrdenCompraService = OrdenCompraService;
exports.OrdenCompraService = OrdenCompraService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(orden_compra_entity_1.OrdenCompraEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(proveedor_entity_1.ProveedorEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], OrdenCompraService);
//# sourceMappingURL=orden-compra.service.js.map