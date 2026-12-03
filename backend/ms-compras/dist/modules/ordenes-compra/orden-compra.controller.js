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
exports.OrdenCompraController = void 0;
const common_1 = require("@nestjs/common");
const orden_compra_service_1 = require("./orden-compra.service");
const crear_orden_compra_dto_1 = require("./dto/crear-orden-compra.dto");
const actualizar_orden_compra_dto_1 = require("./dto/actualizar-orden-compra.dto");
let OrdenCompraController = class OrdenCompraController {
    constructor(ordenCompraService) {
        this.ordenCompraService = ordenCompraService;
    }
    crear(dto) {
        return this.ordenCompraService.crear(dto);
    }
    listar() {
        return this.ordenCompraService.listar();
    }
    buscarPorId(id) {
        return this.ordenCompraService.buscarPorId(id);
    }
    actualizar(id, dto) {
        return this.ordenCompraService.actualizar(id, dto);
    }
    eliminar(id) {
        return this.ordenCompraService.eliminar(id);
    }
};
exports.OrdenCompraController = OrdenCompraController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [crear_orden_compra_dto_1.CrearOrdenCompraDto]),
    __metadata("design:returntype", void 0)
], OrdenCompraController.prototype, "crear", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OrdenCompraController.prototype, "listar", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], OrdenCompraController.prototype, "buscarPorId", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, actualizar_orden_compra_dto_1.ActualizarOrdenCompraDto]),
    __metadata("design:returntype", void 0)
], OrdenCompraController.prototype, "actualizar", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], OrdenCompraController.prototype, "eliminar", null);
exports.OrdenCompraController = OrdenCompraController = __decorate([
    (0, common_1.Controller)('ordenes-compra'),
    __metadata("design:paramtypes", [orden_compra_service_1.OrdenCompraService])
], OrdenCompraController);
//# sourceMappingURL=orden-compra.controller.js.map