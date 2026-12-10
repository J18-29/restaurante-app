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
exports.Evento = void 0;
const typeorm_1 = require("typeorm");
let Evento = class Evento {
};
exports.Evento = Evento;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Evento.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 150 }),
    __metadata("design:type", String)
], Evento.prototype, "titulo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Evento.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40, default: 'otro' }),
    __metadata("design:type", String)
], Evento.prototype, "tipo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fecha_inicio', type: 'timestamp' }),
    __metadata("design:type", Date)
], Evento.prototype, "fechaInicio", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fecha_fin', type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], Evento.prototype, "fechaFin", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", Object)
], Evento.prototype, "ubicacion", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'aforo_maximo', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], Evento.prototype, "aforoMaximo", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'precio_entrada',
        type: 'decimal',
        precision: 8,
        scale: 2,
        default: 0,
    }),
    __metadata("design:type", Number)
], Evento.prototype, "precioEntrada", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Evento.prototype, "publicado", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 30, default: 'programado' }),
    __metadata("design:type", String)
], Evento.prototype, "estado", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'product_id', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], Evento.prototype, "productId", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Evento.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Evento.prototype, "updatedAt", void 0);
exports.Evento = Evento = __decorate([
    (0, typeorm_1.Entity)('events')
], Evento);
//# sourceMappingURL=evento.entity.js.map