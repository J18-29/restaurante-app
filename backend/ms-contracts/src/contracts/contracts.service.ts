import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, FindOptionsWhere, Repository } from 'typeorm';
import { CreateContractDto } from './dto/create-contract.dto';
import { UpdateContractEstadoDto } from './dto/update-contract-estado.dto';
import {Contract,EstadoContrato,TipoContrato,} from './entities/contract.entity';
import { CoordinationSummary, MicroserviceHealthItem,MicroservicesHealthResponse,} from './interfaces/contract-interfaces';
import { CONTRACT_PATTERNS, LINKABLE_SERVICES, LinkableService,} from './patterns/contract-patterns';

const env = (
  globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  }
).process?.env ?? {};

@Injectable()
export class ContractsService {
  private readonly serviceUrls: Record<LinkableService, string> = {
    empleados: env.EMPLEADOS_SERVICE_URL || 'http://ms-empleados:3001',
    clientes: env.CLIENTES_SERVICE_URL || 'http://ms-clientes:3002',
    productos: env.PRODUCTOS_SERVICE_URL || 'http://ms-productos:3003',
    comandas: env.COMANDAS_SERVICE_URL || 'http://ms-comandas:3004',
    compras: env.COMPRAS_SERVICE_URL || 'http://ms-compras:3005',
    eventos: env.EVENTOS_SERVICE_URL || 'http://ms-eventos:3006',
  };

  constructor(
    @InjectRepository(Contract)
    private readonly contractRepository: Repository<Contract>,
  ) {}

  async create(dto: CreateContractDto): Promise<Contract> {
    const _pattern = CONTRACT_PATTERNS.CONTRACT_CREATED;

    const contract = this.contractRepository.create({
      titulo: dto.titulo,
      descripcion: dto.descripcion ?? null,
      tipo: dto.tipo ?? TipoContrato.SERVICIO_GLOBAL,
      estado: dto.estado ?? EstadoContrato.BORRADOR,
      fechaInicio: new Date(dto.fechaInicio),
      fechaFin: dto.fechaFin ? new Date(dto.fechaFin) : null,
      importeTotal: dto.importeTotal ?? 0,
      empleadoId: dto.empleadoId ?? null,
      clienteId: dto.clienteId ?? null,
      productoId: dto.productoId ?? null,
      comandaId: dto.comandaId ?? null,
      compraId: dto.compraId ?? null,
      eventoId: dto.eventoId ?? null,
      serviciosVinculados: dto.serviciosVinculados ?? [...LINKABLE_SERVICES],
    } as DeepPartial<Contract>);

    const saved = await this.contractRepository.save(contract);
    void _pattern;
    return saved;
  }

  async findAll(
    tipo?: TipoContrato,
    estado?: EstadoContrato,
  ): Promise<Contract[]> {
    const where: FindOptionsWhere<Contract> = {};
    if (tipo) where.tipo = tipo;
    if (estado) where.estado = estado;

    return this.contractRepository.find({
      where,
      order: { fechaInicio: 'ASC', id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Contract> {
    const contract = await this.contractRepository.findOne({ where: { id } });
    if (!contract) {
      throw new NotFoundException(`Contrato con id ${id} no encontrado`);
    }
    return contract;
  }

  async updateEstado(
    id: number,
    dto: UpdateContractEstadoDto,
  ): Promise<Contract> {
    const _pattern = CONTRACT_PATTERNS.CONTRACT_ESTADO_UPDATED;
    const contract = await this.findOne(id);
    contract.estado = dto.estado;
    const updated = await this.contractRepository.save(contract);
    void _pattern;
    return updated;
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const contract = await this.findOne(id);
    await this.contractRepository.remove(contract);
    return { deleted: true, id };
  }

  async checkMicroservicesHealth(): Promise<MicroservicesHealthResponse> {
    const _pattern = CONTRACT_PATTERNS.SERVICES_CHECK_HEALTH;
    const entries = Object.entries(this.serviceUrls) as [
      LinkableService,
      string,
    ][];

    const results: MicroserviceHealthItem[] = await Promise.all(
      entries.map(async ([name, baseUrl]) => {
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
        } catch (err) {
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
      }),
    );

    return {
      checkedAt: new Date().toISOString(),
      pattern: _pattern,
      totalServices: results.length,
      reachableCount: results.filter((r) => r.reachable).length,
      services: results,
    };
  }

  async getCoordinationSummary(id: number): Promise<CoordinationSummary> {
    const _pattern = CONTRACT_PATTERNS.COORDINATION_GET_SUMMARY;
    const contract = await this.findOne(id);
    const health = await this.checkMicroservicesHealth();

    const linkedMap: { service: LinkableService; referenceId?: number | null }[] =
      [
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
      serviciosVinculados: contract.serviciosVinculados ?? [...LINKABLE_SERVICES],
      linkedServices: linkedMap.map(({ service, referenceId }) => ({
        service,
        referenceId: referenceId ?? undefined,
        status: referenceId ? 'linked' : 'not_linked',
      })),
      contract,
      microservices: health,
    };
  }
}