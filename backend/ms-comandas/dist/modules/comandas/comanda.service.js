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
exports.ComandaService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const comanda_entity_1 = require("./entities/comanda.entity");
const comanda_item_entity_1 = require("./entities/comanda-item.entity");
const mesa_entity_1 = require("../mesas/entities/mesa.entity");
let ComandaService = class ComandaService {
    constructor(comandaRepository, comandaItemRepository, mesaRepository) {
        this.comandaRepository = comandaRepository;
        this.comandaItemRepository = comandaItemRepository;
        this.mesaRepository = mesaRepository;
    }
    async crear(dto) {
        const mesa = await this.mesaRepository.findOne({
            where: { id: dto.tableId },
        });
        if (!mesa) {
            throw new common_1.NotFoundException(`Mesa con id ${dto.tableId} no encontrada`);
        }
        const items = dto.items.map((itemDto) => this.comandaItemRepository.create({
            productId: itemDto.productId,
            cantidad: itemDto.cantidad,
            observaciones: itemDto.observaciones ?? null,
        }));
        const comanda = this.comandaRepository.create({
            tableId: dto.tableId,
            estado: 'pendiente',
            items,
        });
        const guardada = await this.comandaRepository.save(comanda);
        if (mesa.estado !== 'ocupada') {
            mesa.estado = 'ocupada';
            await this.mesaRepository.save(mesa);
        }
        return this.buscarPorId(guardada.id);
    }
    async listar() {
        return this.comandaRepository.find({
            relations: ['items', 'mesa'],
            order: { id: 'DESC' },
        });
    }
    async buscarPorId(id) {
        const comanda = await this.comandaRepository.findOne({
            where: { id },
            relations: ['items', 'mesa'],
        });
        if (!comanda) {
            throw new common_1.NotFoundException(`Comanda con id ${id} no encontrada`);
        }
        return comanda;
    }
    async agregarItem(orderId, dto) {
        await this.buscarPorId(orderId);
        const nuevoItem = this.comandaItemRepository.create({
            orderId,
            productId: dto.productId,
            cantidad: dto.cantidad,
            observaciones: dto.observaciones ?? null,
        });
        await this.comandaItemRepository.save(nuevoItem);
        return this.buscarPorId(orderId);
    }
    async actualizarEstado(id, estado) {
        const comanda = await this.buscarPorId(id);
        comanda.estado = estado;
        await this.comandaRepository.save(comanda);
        if (estado === 'pagado') {
            const mesa = await this.mesaRepository.findOne({
                where: { id: comanda.tableId },
            });
            if (mesa) {
                mesa.estado = 'libre';
                await this.mesaRepository.save(mesa);
            }
        }
        return this.buscarPorId(id);
    }
};
exports.ComandaService = ComandaService;
exports.ComandaService = ComandaService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(comanda_entity_1.ComandaEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(comanda_item_entity_1.ComandaItemEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(mesa_entity_1.MesaEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ComandaService);
//# sourceMappingURL=comanda.service.js.map