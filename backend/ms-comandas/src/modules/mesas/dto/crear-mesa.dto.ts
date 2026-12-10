import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { EstadoMesa } from '../entities/mesa.entity';

export class CrearMesaDto {
  @IsString()
  @IsNotEmpty()
  numero!: string;

  @IsOptional()
  @IsIn(['libre', 'ocupada'])
  estado?: EstadoMesa;
}