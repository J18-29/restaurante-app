"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const proveedor_module_1 = require("./modules/proveedores/proveedor.module");
const orden_compra_module_1 = require("./modules/ordenes-compra/orden-compra.module");
const proveedor_entity_1 = require("./modules/proveedores/entities/proveedor.entity");
const orden_compra_entity_1 = require("./modules/ordenes-compra/entities/orden-compra.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: process.env.DB_HOST || 'postgres',
                port: Number(process.env.DB_PORT) || 5432,
                username: process.env.DB_USER || 'postgres',
                password: process.env.DB_PASSWORD || 'root123',
                database: process.env.DB_NAME || 'restaurante_db',
                entities: [proveedor_entity_1.ProveedorEntity, orden_compra_entity_1.OrdenCompraEntity],
                synchronize: process.env.DB_SYNC !== 'false',
            }),
            proveedor_module_1.ProveedorModule,
            orden_compra_module_1.OrdenCompraModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map