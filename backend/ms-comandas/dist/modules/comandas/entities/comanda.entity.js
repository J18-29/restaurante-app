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
exports.ComandaEntity = void 0;
const typeorm_1 = require("typeorm");
const mesa_entity_1 = require("../../mesas/entities/mesa.entity");
const comanda_item_entity_1 = require("./comanda-item.entity");
let ComandaEntity = class ComandaEntity {
};
exports.ComandaEntity = ComandaEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], ComandaEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'table_id' }),
    __metadata("design:type", Number)
], ComandaEntity.prototype, "tableId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => mesa_entity_1.MesaEntity, (mesa) => mesa.comandas, {
        onDelete: 'RESTRICT',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'table_id' }),
    __metadata("design:type", mesa_entity_1.MesaEntity)
], ComandaEntity.prototype, "mesa", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 30, default: 'pendiente' }),
    __metadata("design:type", String)
], ComandaEntity.prototype, "estado", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], ComandaEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => comanda_item_entity_1.ComandaItemEntity, (item) => item.comanda, {
        cascade: true,
    }),
    __metadata("design:type", Array)
], ComandaEntity.prototype, "items", void 0);
exports.ComandaEntity = ComandaEntity = __decorate([
    (0, typeorm_1.Entity)('orders')
], ComandaEntity);
//# sourceMappingURL=comanda.entity.js.map