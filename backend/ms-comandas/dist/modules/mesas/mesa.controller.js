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
exports.MesaController = void 0;
const common_1 = require("@nestjs/common");
const mesa_service_1 = require("./mesa.service");
const crear_mesa_dto_1 = require("./dto/crear-mesa.dto");
const actualizar_estado_mesa_dto_1 = require("./dto/actualizar-estado-mesa.dto");
let MesaController = class MesaController {
    constructor(mesaService) {
        this.mesaService = mesaService;
    }
    crear(dto) {
        return this.mesaService.crear(dto);
    }
    listar() {
        return this.mesaService.listar();
    }
    buscarPorId(id) {
        return this.mesaService.buscarPorId(id);
    }
    actualizarEstado(id, dto) {
        return this.mesaService.actualizarEstado(id, dto.estado);
    }
};
exports.MesaController = MesaController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [crear_mesa_dto_1.CrearMesaDto]),
    __metadata("design:returntype", void 0)
], MesaController.prototype, "crear", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MesaController.prototype, "listar", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], MesaController.prototype, "buscarPorId", null);
__decorate([
    (0, common_1.Patch)(':id/estado'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, actualizar_estado_mesa_dto_1.ActualizarEstadoMesaDto]),
    __metadata("design:returntype", void 0)
], MesaController.prototype, "actualizarEstado", null);
exports.MesaController = MesaController = __decorate([
    (0, common_1.Controller)('mesas'),
    __metadata("design:paramtypes", [mesa_service_1.MesaService])
], MesaController);
//# sourceMappingURL=mesa.controller.js.map