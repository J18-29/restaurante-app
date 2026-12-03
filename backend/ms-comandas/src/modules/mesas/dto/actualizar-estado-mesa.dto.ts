import { IsNotEmpty, IsString } from 'class-validator';

export class ActualizarEstadoMesaDto {
  @IsString()
  @IsNotEmpty()
  estado!: string;
}