import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ComandaEntity } from './comanda.entity';

@Entity('order_items')
export class ComandaItemEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'order_id' })
  orderId!: number;

  @ManyToOne(() => ComandaEntity, (comanda) => comanda.items, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'order_id' })
  comanda!: ComandaEntity;

  @Column({ name: 'product_id' })
  productId!: number;

  @Column({ type: 'int', default: 1 })
  cantidad!: number;

  @Column({ type: 'text', nullable: true })
  observaciones?: string | null;
}