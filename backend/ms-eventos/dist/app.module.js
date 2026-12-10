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
const evento_entity_1 = require("./eventos/entities/evento.entity");
const eventos_controller_1 = require("./eventos/eventos.controller");
const eventos_service_1 = require("./eventos/eventos.service");
const env = globalThis.process?.env ?? {};
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: env.DB_HOST || 'postgres',
                port: Number(env.DB_PORT || 5432),
                username: env.DB_USER || 'postgres',
                password: env.DB_PASSWORD || 'postgres123',
                database: env.DB_NAME || 'restaurante_db',
                entities: [evento_entity_1.Evento],
                synchronize: (env.DB_SYNC || 'true') === 'true',
            }),
            typeorm_1.TypeOrmModule.forFeature([evento_entity_1.Evento]),
        ],
        controllers: [eventos_controller_1.EventosController],
        providers: [eventos_service_1.EventosService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map