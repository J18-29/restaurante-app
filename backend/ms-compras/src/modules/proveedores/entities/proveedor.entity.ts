import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { OrdenCompraEntity } from '../../ordenes-compra/entities/orden-compra.entity';

@Entity('suppliers')
export class ProveedorEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 120 })
  nombre!: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  contacto?: string | null;

  @Column({ type: 'varchar', length: 40, nullable: true })
  telefono?: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  email?: string | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  direccion?: string | null;

  @Column({ type: 'varchar', length: 25, nullable: true })
  cif?: string | null;

  @Column({ type: 'text', nullable: true })
  notas?: string | null;

  @Column({ type: 'boolean', default: true })
  activo!: boolean;

  @OneToMany(() => OrdenCompraEntity, (orden) => orden.proveedor)
  ordenesCompra!: OrdenCompraEntity[];
}