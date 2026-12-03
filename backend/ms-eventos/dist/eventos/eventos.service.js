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
exports.EventosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const evento_entity_1 = require("./entities/evento.entity");
let EventosService = class EventosService {
    constructor(eventoRepo) {
        this.eventoRepo = eventoRepo;
    }
    async create(dto) {
        const evento = this.eventoRepo.create({
            titulo: dto.titulo,
            descripcion: dto.descripcion ?? null,
            tipo: dto.tipo ?? 'otro',
            fechaInicio: new Date(dto.fechaInicio),
            fechaFin: dto.fechaFin ? new Date(dto.fechaFin) : null,
            ubicacion: dto.ubicacion ?? null,
            aforoMaximo: dto.aforoMaximo ?? null,
            precioEntrada: dto.precioEntrada ?? 0,
            publicado: dto.publicado ?? true,
            estado: dto.estado ?? 'programado',
            productId: dto.productId ?? null,
        });
        return this.eventoRepo.save(evento);
    }
    async findAll(filtros) {
        const where = {};
        if (filtros?.publicado === 'true')
            where.publicado = true;
        if (filtros?.publicado === 'false')
            where.publicado = false;
        if (filtros?.tipo)
            where.tipo = filtros.tipo;
        return this.eventoRepo.find({
            where,
            order: { fechaInicio: 'ASC' },
        });
    }
    async findOne(id) {
        const evento = await this.eventoRepo.findOne({ where: { id } });
        if (!evento) {
            throw new common_1.NotFoundException(`Evento #${id} no encontrado`);
        }
        return evento;
    }
    async updateEstado(id, estado) {
        const evento = await this.findOne(id);
        evento.estado = estado;
        return this.eventoRepo.save(evento);
    }
    async remove(id) {
        const evento = await this.findOne(id);
        await this.eventoRepo.remove(evento);
        return { deleted: true, id };
    }
};
exports.EventosService = EventosService;
exports.EventosService = EventosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(evento_entity_1.Evento)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EventosService);
//# sourceMappingURL=eventos.service.js.map