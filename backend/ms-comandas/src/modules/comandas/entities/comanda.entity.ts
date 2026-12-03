import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { MesaEntity } from '../../mesas/entities/mesa.entity';
import { ComandaItemEntity } from './comanda-item.entity';

export type EstadoComanda =
  | 'pendiente'
  | 'en_preparacion'
  | 'listo'
  | 'servido'
  | 'pagado';

@Entity('orders')
export class ComandaEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'table_id' })
  tableId!: number;

  @ManyToOne(() => MesaEntity, (mesa) => mesa.comandas, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'table_id' })
  mesa!: MesaEntity;

  @Column({ type: 'varchar', length: 30, default: 'pendiente' })
  estado!: EstadoComanda;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @OneToMany(() => ComandaItemEntity, (item) => item.comanda, {
    cascade: true,
  })
  items!: ComandaItemEntity[];
}