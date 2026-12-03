import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ProveedorEntity } from '../../proveedores/entities/proveedor.entity';

export type EstadoOrdenCompra =
  | 'pendiente'
  | 'aprobada'
  | 'recibida'
  | 'cancelada';

@Entity('purchase_orders')
export class OrdenCompraEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'supplier_id' })
  supplierId!: number;

  @ManyToOne(() => ProveedorEntity, (proveedor) => proveedor.ordenesCompra, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'supplier_id' })
  proveedor!: ProveedorEntity;

  @Column({ type: 'varchar', length: 255, nullable: true })
  descripcion!: string | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  costo!: number;

  @Column({ type: 'varchar', length: 30, default: 'pendiente' })
  estado!: EstadoOrdenCompra;
}