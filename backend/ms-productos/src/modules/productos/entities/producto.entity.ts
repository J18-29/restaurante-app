import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { CategoriaEntity } from '../../categorias/entities/categoria.entity';

@Entity('products')
export class ProductoEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 120 })
  nombre!: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio!: number;

  @Column({ type: 'boolean', default: true })
  disponible!: boolean;

  @Column({ name: 'category_id', type: 'int', nullable: true })
  category_id?: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  categoria?: string;

  @ManyToOne(() => CategoriaEntity, (categoria) => categoria.productos, {
    nullable: true,
  })
  @JoinColumn({ name: 'category_id' })
  category?: CategoriaEntity;
}