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
exports.ComandaController = void 0;
const common_1 = require("@nestjs/common");
const comanda_service_1 = require("./comanda.service");
const crear_comanda_dto_1 = require("./dto/crear-comanda.dto");
const crear_comanda_item_dto_1 = require("./dto/crear-comanda-item.dto");
const actualizar_estado_comanda_dto_1 = require("./dto/actualizar-estado-comanda.dto");
let ComandaController = class ComandaController {
    constructor(comandaService) {
        this.comandaService = comandaService;
    }
    crear(dto) {
        return this.comandaService.crear(dto);
    }
    listar() {
        return this.comandaService.listar();
    }
    buscarPorId(id) {
        return this.comandaService.buscarPorId(id);
    }
    agregarItem(id, dto) {
        return this.comandaService.agregarItem(id, dto);
    }
    actualizarEstado(id, dto) {
        return this.comandaService.actualizarEstado(id, dto.estado);
    }
};
exports.ComandaController = ComandaController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [crear_comanda_dto_1.CrearComandaDto]),
    __metadata("design:returntype", void 0)
], ComandaController.prototype, "crear", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ComandaController.prototype, "listar", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ComandaController.prototype, "buscarPorId", null);
__decorate([
    (0, common_1.Post)(':id/items'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, crear_comanda_item_dto_1.CrearComandaItemDto]),
    __metadata("design:returntype", void 0)
], ComandaController.prototype, "agregarItem", null);
__decorate([
    (0, common_1.Patch)(':id/estado'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, actualizar_estado_comanda_dto_1.ActualizarEstadoComandaDto]),
    __metadata("design:returntype", void 0)
], ComandaController.prototype, "actualizarEstado", null);
exports.ComandaController = ComandaController = __decorate([
    (0, common_1.Controller)('comandas'),
    __metadata("design:paramtypes", [comanda_service_1.ComandaService])
], ComandaController);
//# sourceMappingURL=comanda.controller.js.map