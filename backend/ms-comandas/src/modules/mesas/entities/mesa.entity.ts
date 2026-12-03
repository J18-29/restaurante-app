import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ComandaEntity } from '../../comandas/entities/comanda.entity';

export type EstadoMesa = 'libre' | 'ocupada';

@Entity('tables')
export class MesaEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  numero!: string;

  @Column({ type: 'varchar', length: 20, default: 'libre' })
  estado!: EstadoMesa;

  @OneToMany(() => ComandaEntity, (comanda) => comanda.mesa)
  comandas!: ComandaEntity[];
}