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
exports.OrdenCompraEntity = void 0;
const typeorm_1 = require("typeorm");
const proveedor_entity_1 = require("../../proveedores/entities/proveedor.entity");
let OrdenCompraEntity = class OrdenCompraEntity {
};
exports.OrdenCompraEntity = OrdenCompraEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], OrdenCompraEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'supplier_id' }),
    __metadata("design:type", Number)
], OrdenCompraEntity.prototype, "supplierId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => proveedor_entity_1.ProveedorEntity, (proveedor) => proveedor.ordenesCompra, {
        onDelete: 'RESTRICT',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'supplier_id' }),
    __metadata("design:type", proveedor_entity_1.ProveedorEntity)
], OrdenCompraEntity.prototype, "proveedor", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], OrdenCompraEntity.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], OrdenCompraEntity.prototype, "costo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 30, default: 'pendiente' }),
    __metadata("design:type", String)
], OrdenCompraEntity.prototype, "estado", void 0);
exports.OrdenCompraEntity = OrdenCompraEntity = __decorate([
    (0, typeorm_1.Entity)('purchase_orders')
], OrdenCompraEntity);
//# sourceMappingURL=orden-compra.entity.js.map