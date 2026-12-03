import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum TipoContrato {
  PROVEEDOR = 'proveedor',
  EMPLEADO = 'empleado',
  EVENTO = 'evento',
  SERVICIO_GLOBAL = 'servicio_global',
}

export enum EstadoContrato {
  BORRADOR = 'borrador',
  ACTIVO = 'activo',
  PAUSADO = 'pausado',
  FINALIZADO = 'finalizado',
  CANCELADO = 'cancelado',
}

@Entity('contracts')
export class Contract {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 160 })
  titulo!: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  @Column({
    type: 'enum',
    enum: TipoContrato,
    default: TipoContrato.SERVICIO_GLOBAL,
  })
  tipo!: TipoContrato;

  @Column({
    type: 'enum',
    enum: EstadoContrato,
    default: EstadoContrato.BORRADOR,
  })
  estado!: EstadoContrato;

  @Column({ name: 'fecha_inicio', type: 'timestamp' })
  fechaInicio!: Date;

  @Column({ name: 'fecha_fin', type: 'timestamp', nullable: true })
  fechaFin?: Date;

  @Column({
    name: 'importe_total',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  importeTotal!: number;

  @Column({ name: 'empleado_id', type: 'int', nullable: true })
  empleadoId?: number;

  @Column({ name: 'cliente_id', type: 'int', nullable: true })
  clienteId?: number;

  @Column({ name: 'producto_id', type: 'int', nullable: true })
  productoId?: number;

  @Column({ name: 'comanda_id', type: 'int', nullable: true })
  comandaId?: number;

  @Column({ name: 'compra_id', type: 'int', nullable: true })
  compraId?: number;

  @Column({ name: 'evento_id', type: 'int', nullable: true })
  eventoId?: number;

  @Column({ name: 'servicios_vinculados', type: 'jsonb', nullable: true })
  serviciosVinculados?: string[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}