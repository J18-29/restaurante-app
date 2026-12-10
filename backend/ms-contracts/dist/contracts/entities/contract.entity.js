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
exports.Contract = exports.EstadoContrato = exports.TipoContrato = void 0;
const typeorm_1 = require("typeorm");
var TipoContrato;
(function (TipoContrato) {
    TipoContrato["PROVEEDOR"] = "proveedor";
    TipoContrato["EMPLEADO"] = "empleado";
    TipoContrato["EVENTO"] = "evento";
    TipoContrato["SERVICIO_GLOBAL"] = "servicio_global";
})(TipoContrato || (exports.TipoContrato = TipoContrato = {}));
var EstadoContrato;
(function (EstadoContrato) {
    EstadoContrato["BORRADOR"] = "borrador";
    EstadoContrato["ACTIVO"] = "activo";
    EstadoContrato["PAUSADO"] = "pausado";
    EstadoContrato["FINALIZADO"] = "finalizado";
    EstadoContrato["CANCELADO"] = "cancelado";
})(EstadoContrato || (exports.EstadoContrato = EstadoContrato = {}));
let Contract = class Contract {
};
exports.Contract = Contract;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Contract.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 160 }),
    __metadata("design:type", String)
], Contract.prototype, "titulo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Contract.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: TipoContrato,
        default: TipoContrato.SERVICIO_GLOBAL,
    }),
    __metadata("design:type", String)
], Contract.prototype, "tipo", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: EstadoContrato,
        default: EstadoContrato.BORRADOR,
    }),
    __metadata("design:type", String)
], Contract.prototype, "estado", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fecha_inicio', type: 'timestamp' }),
    __metadata("design:type", Date)
], Contract.prototype, "fechaInicio", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fecha_fin', type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], Contract.prototype, "fechaFin", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'importe_total',
        type: 'decimal',
        precision: 10,
        scale: 2,
        default: 0,
    }),
    __metadata("design:type", Number)
], Contract.prototype, "importeTotal", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'empleado_id', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], Contract.prototype, "empleadoId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'cliente_id', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], Contract.prototype, "clienteId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'producto_id', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], Contract.prototype, "productoId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'comanda_id', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], Contract.prototype, "comandaId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'compra_id', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], Contract.prototype, "compraId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'evento_id', type: 'int', nullable: true }),
    __metadata("design:type", Number)
], Contract.prototype, "eventoId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'servicios_vinculados', type: 'jsonb', nullable: true }),
    __metadata("design:type", Array)
], Contract.prototype, "serviciosVinculados", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Contract.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Contract.prototype, "updatedAt", void 0);
exports.Contract = Contract = __decorate([
    (0, typeorm_1.Entity)('contracts')
], Contract);
//# sourceMappingURL=contract.entity.js.map