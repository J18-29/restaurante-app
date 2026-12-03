import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

export type RolUsuario = 'admin' | 'camarero' | 'cocinero';

@Entity('users')
export class EmpleadoEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 120 })
  nombre: string;

  @Column({ type: 'varchar', length: 150, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  password: string;

  @Column({ type: 'varchar', length: 30, default: 'camarero' })
  rol: RolUsuario;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;
}