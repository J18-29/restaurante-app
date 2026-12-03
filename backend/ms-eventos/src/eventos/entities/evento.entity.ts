import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export type TipoEvento =
  | 'presentacion_plato'
  | 'concierto'
  | 'cata'
  | 'tematico'
  | 'otro';

export type EstadoEvento =
  | 'programado'
  | 'en_curso'
  | 'finalizado'
  | 'cancelado';

@Entity('events')
export class Evento {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 150 })
  titulo!: string;

  @Column({ type: 'text', nullable: true })
  descripcion!: string | null;

  @Column({ type: 'varchar', length: 40, default: 'otro' })
  tipo!: TipoEvento;

  @Column({ name: 'fecha_inicio', type: 'timestamp' })
  fechaInicio!: Date;

  @Column({ name: 'fecha_fin', type: 'timestamp', nullable: true })
  fechaFin!: Date | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  ubicacion!: string | null;

  @Column({ name: 'aforo_maximo', type: 'int', nullable: true })
  aforoMaximo!: number | null;

  @Column({
    name: 'precio_entrada',
    type: 'decimal',
    precision: 8,
    scale: 2,
    default: 0,
  })
  precioEntrada!: number;

  @Column({ type: 'boolean', default: true })
  publicado!: boolean;

  @Column({ type: 'varchar', length: 30, default: 'programado' })
  estado!: EstadoEvento;

  @Column({ name: 'product_id', type: 'int', nullable: true })
  productId!: number | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}