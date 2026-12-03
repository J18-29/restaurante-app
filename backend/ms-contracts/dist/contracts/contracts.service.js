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
exports.ContractsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const contract_entity_1 = require("./entities/contract.entity");
const contract_patterns_1 = require("./patterns/contract-patterns");
const env = globalThis.process?.env ?? {};
let ContractsService = class ContractsService {
    constructor(contractRepository) {
        this.contractRepository = contractRepository;
        this.serviceUrls = {
            empleados: env.EMPLEADOS_SERVICE_URL || 'http://ms-empleados:3001',
            clientes: env.CLIENTES_SERVICE_URL || 'http://ms-clientes:3002',
            productos: env.PRODUCTOS_SERVICE_URL || 'http://ms-productos:3003',
            comandas: env.COMANDAS_SERVICE_URL || 'http://ms-comandas:3004',
            compras: env.COMPRAS_SERVICE_URL || 'http://ms-compras:3005',
            eventos: env.EVENTOS_SERVICE_URL || 'http://ms-eventos:3006',
        };
    }
    async create(dto) {
        const _pattern = contract_patterns_1.CONTRACT_PATTERNS.CONTRACT_CREATED;
        const contract = this.contractRepository.create({
            titulo: dto.titulo,
            descripcion: dto.descripcion ?? null,
            tipo: dto.tipo ?? contract_entity_1.TipoContrato.SERVICIO_GLOBAL,
            estado: dto.estado ?? contract_entity_1.EstadoContrato.BORRADOR,
            fechaInicio: new Date(dto.fechaInicio),
            fechaFin: dto.fechaFin ? new Date(dto.fechaFin) : null,
            importeTotal: dto.importeTotal ?? 0,
            empleadoId: dto.empleadoId ?? null,
            clienteId: dto.clienteId ?? null,
            productoId: dto.productoId ?? null,
            comandaId: dto.comandaId ?? null,
            compraId: dto.compraId ?? null,
            eventoId: dto.eventoId ?? null,
            serviciosVinculados: dto.serviciosVinculados ?? [...contract_patterns_1.LINKABLE_SERVICES],
        });
        const saved = await this.contractRepository.save(contract);
        void _pattern;
        return saved;
    }
    async findAll(tipo, estado) {
        const where = {};
        if (tipo)
            where.tipo = tipo;
        if (estado)
            where.estado = estado;
        return this.contractRepository.find({
            where,
            order: { fechaInicio: 'ASC', id: 'ASC' },
        });
    }
    async findOne(id) {
        const contract = await this.contractRepository.findOne({ where: { id } });
        if (!contract) {
            throw new common_1.NotFoundException(`Contrato con id ${id} no encontrado`);
        }
        return contract;
    }
    async updateEstado(id, dto) {
        const _pattern = contract_patterns_1.CONTRACT_PATTERNS.CONTRACT_ESTADO_UPDATED;
        const contract = await this.findOne(id);
        contract.estado = dto.estado;
        const updated = await this.contractRepository.save(contract);
        void _pattern;
        return updated;
    }
    async remove(id) {
        const contract = await this.findOne(id);
        await this.contractRepository.remove(contract);
        return { deleted: true, id };
    }
    async checkMicroservicesHealth() {
        const _pattern = contract_patterns_1.CONTRACT_PATTERNS.SERVICES_CHECK_HEALTH;
        const entries = Object.entries(this.serviceUrls);
        const results = await Promise.all(entries.map(async ([name, baseUrl]) => {
            const cleanUrl = baseUrl.replace(/\/+$/, '');
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 2500);
            const start = Date.now();
            try {
                const res = await fetch(`${cleanUrl}/${name}`, {
                    method: 'GET',
                    signal: controller.signal,
                });
                clearTimeout(timeout);
                return {
                    service: name,
                    url: cleanUrl,
                    reachable: true,
                    status: res.ok ? 'up' : 'degraded',
                    httpStatus: res.status,
                    responseTimeMs: Date.now() - start,
                    detail: `Patrón: ${_pattern}`,
                };
            }
            catch (err) {
                clearTimeout(timeout);
                return {
                    service: name,
                    url: cleanUrl,
                    reachable: false,
                    status: 'down',
                    responseTimeMs: Date.now() - start,
                    error: err instanceof Error ? err.message : 'Sin conexión',
                    detail: `Patrón: ${_pattern}`,
                };
            }
        }));
        return {
            checkedAt: new Date().toISOString(),
            pattern: _pattern,
            totalServices: results.length,
            reachableCount: results.filter((r) => r.reachable).length,
            services: results,
        };
    }
    async getCoordinationSummary(id) {
        const _pattern = contract_patterns_1.CONTRACT_PATTERNS.COORDINATION_GET_SUMMARY;
        const contract = await this.findOne(id);
        const health = await this.checkMicroservicesHealth();
        const linkedMap = [
            { service: 'empleados', referenceId: contract.empleadoId },
            { service: 'clientes', referenceId: contract.clienteId },
            { service: 'productos', referenceId: contract.productoId },
            { service: 'comandas', referenceId: contract.comandaId },
            { service: 'compras', referenceId: contract.compraId },
            { service: 'eventos', referenceId: contract.eventoId },
        ];
        return {
            contractId: contract.id,
            titulo: contract.titulo,
            tipo: contract.tipo,
            estado: contract.estado,
            pattern: _pattern,
            serviciosVinculados: contract.serviciosVinculados ?? [...contract_patterns_1.LINKABLE_SERVICES],
            linkedServices: linkedMap.map(({ service, referenceId }) => ({
                service,
                referenceId: referenceId ?? undefined,
                status: referenceId ? 'linked' : 'not_linked',
            })),
            contract,
            microservices: health,
        };
    }
};
exports.ContractsService = ContractsService;
exports.ContractsService = ContractsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(contract_entity_1.Contract)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ContractsService);
//# sourceMappingURL=contracts.service.js.map