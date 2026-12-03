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
const mesa_module_1 = require("./modules/mesas/mesa.module");
const comanda_module_1 = require("./modules/comandas/comanda.module");
const mesa_entity_1 = require("./modules/mesas/entities/mesa.entity");
const comanda_entity_1 = require("./modules/comandas/entities/comanda.entity");
const comanda_item_entity_1 = require("./modules/comandas/entities/comanda-item.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: process.env.DB_HOST || 'localhost',
                port: Number(process.env.DB_PORT) || 5432,
                username: process.env.DB_USER || process.env.DB_USERNAME || 'postgres',
                password: process.env.DB_PASSWORD || 'postgres123',
                database: process.env.DB_NAME || process.env.DB_DATABASE || 'restaurante_db',
                entities: [mesa_entity_1.MesaEntity, comanda_entity_1.ComandaEntity, comanda_item_entity_1.ComandaItemEntity],
                synchronize: process.env.DB_SYNC !== 'false',
            }),
            mesa_module_1.MesaModule,
            comanda_module_1.ComandaModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map