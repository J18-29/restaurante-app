"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComandaModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const comanda_entity_1 = require("./entities/comanda.entity");
const comanda_item_entity_1 = require("./entities/comanda-item.entity");
const mesa_module_1 = require("../mesas/mesa.module");
const comanda_service_1 = require("./comanda.service");
const comanda_controller_1 = require("./comanda.controller");
let ComandaModule = class ComandaModule {
};
exports.ComandaModule = ComandaModule;
exports.ComandaModule = ComandaModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([comanda_entity_1.ComandaEntity, comanda_item_entity_1.ComandaItemEntity]),
            mesa_module_1.MesaModule,
        ],
        controllers: [comanda_controller_1.ComandaController],
        providers: [comanda_service_1.ComandaService],
    })
], ComandaModule);
//# sourceMappingURL=comanda.module.js.map