"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdenCompraModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const orden_compra_entity_1 = require("./entities/orden-compra.entity");
const proveedor_module_1 = require("../proveedores/proveedor.module");
const orden_compra_service_1 = require("./orden-compra.service");
const orden_compra_controller_1 = require("./orden-compra.controller");
let OrdenCompraModule = class OrdenCompraModule {
};
exports.OrdenCompraModule = OrdenCompraModule;
exports.OrdenCompraModule = OrdenCompraModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([orden_compra_entity_1.OrdenCompraEntity]),
            proveedor_module_1.ProveedorModule,
        ],
        controllers: [orden_compra_controller_1.OrdenCompraController],
        providers: [orden_compra_service_1.OrdenCompraService],
    })
], OrdenCompraModule);
//# sourceMappingURL=orden-compra.module.js.map