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
exports.ProveedorService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const proveedor_entity_1 = require("./entities/proveedor.entity");
let ProveedorService = class ProveedorService {
    constructor(proveedorRepository) {
        this.proveedorRepository = proveedorRepository;
    }
    async crear(dto) {
        const proveedor = this.proveedorRepository.create({
            nombre: dto.nombre,
            contacto: dto.contacto ?? null,
            telefono: dto.telefono ?? null,
            email: dto.email ?? null,
            direccion: dto.direccion ?? null,
            cif: dto.cif ?? null,
            notas: dto.notas ?? null,
            activo: dto.activo ?? true,
        });
        return this.proveedorRepository.save(proveedor);
    }
    async listar() {
        return this.proveedorRepository.find({
            order: { id: 'ASC' },
        });
    }
    async buscarPorId(id) {
        const proveedor = await this.proveedorRepository.findOne({ where: { id } });
        if (!proveedor) {
            throw new common_1.NotFoundException(`Proveedor con id ${id} no encontrado`);
        }
        return proveedor;
    }
    async actualizar(id, dto) {
        const proveedor = await this.buscarPorId(id);
        Object.assign(proveedor, dto);
        return this.proveedorRepository.save(proveedor);
    }
    async eliminar(id) {
        const proveedor = await this.buscarPorId(id);
        await this.proveedorRepository.remove(proveedor);
    }
};
exports.ProveedorService = ProveedorService;
exports.ProveedorService = ProveedorService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(proveedor_entity_1.ProveedorEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProveedorService);
//# sourceMappingURL=proveedor.service.js.map