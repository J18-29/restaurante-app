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
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const fs = require("fs");
const path = require("path");
const empleado_entity_1 = require("../entities/empleado.entity");
let SeedService = class SeedService {
    constructor(empleadoRepository) {
        this.empleadoRepository = empleadoRepository;
    }
    leerEmpleadosJson() {
        const candidates = [
            path.join(__dirname, 'data', 'empleados.json'),
            path.join(process.cwd(), 'src', 'modules', 'empleados', 'seed', 'data', 'empleados.json'),
        ];
        const filePath = candidates.find((p) => fs.existsSync(p));
        if (!filePath) {
            throw new Error(`No se encontró empleados.json en ninguna ruta esperada: ${candidates.join(', ')}`);
        }
        const raw = fs.readFileSync(filePath, 'utf-8');
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    }
    async ejecutarSeedEmpleados() {
        const items = this.leerEmpleadosJson();
        let insertados = 0;
        let omitidosPorExistir = 0;
        for (const item of items) {
            if (!item?.nombre?.trim() || !item?.email?.trim() || !item?.password) {
                continue;
            }
            const emailLimpio = item.email.trim().toLowerCase();
            const existente = await this.empleadoRepository.findOne({
                where: { email: emailLimpio },
            });
            if (existente) {
                omitidosPorExistir++;
                continue;
            }
            const rolValido = item.rol === 'admin' ||
                item.rol === 'camarero' ||
                item.rol === 'cocinero'
                ? item.rol
                : 'camarero';
            const nuevo = this.empleadoRepository.create({
                nombre: item.nombre.trim(),
                email: emailLimpio,
                password: item.password,
                rol: rolValido,
            });
            await this.empleadoRepository.save(nuevo);
            insertados++;
        }
        return {
            totalEnJson: items.length,
            insertados,
            omitidosPorExistir,
        };
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(empleado_entity_1.EmpleadoEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SeedService);
//# sourceMappingURL=seed.service.js.map