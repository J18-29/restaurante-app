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
exports.MesaService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const mesa_entity_1 = require("./entities/mesa.entity");
let MesaService = class MesaService {
    constructor(mesaRepository) {
        this.mesaRepository = mesaRepository;
    }
    async crear(dto) {
        const mesa = this.mesaRepository.create({
            numero: dto.numero,
            estado: dto.estado ?? 'libre',
        });
        return this.mesaRepository.save(mesa);
    }
    async listar() {
        return this.mesaRepository.find({
            order: { id: 'ASC' },
        });
    }
    async buscarPorId(id) {
        const mesa = await this.mesaRepository.findOne({ where: { id } });
        if (!mesa) {
            throw new common_1.NotFoundException(`Mesa con id ${id} no encontrada`);
        }
        return mesa;
    }
    async actualizarEstado(id, estado) {
        const mesa = await this.buscarPorId(id);
        mesa.estado = estado;
        return this.mesaRepository.save(mesa);
    }
};
exports.MesaService = MesaService;
exports.MesaService = MesaService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(mesa_entity_1.MesaEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MesaService);
//# sourceMappingURL=mesa.service.js.map