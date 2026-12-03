import { IsIn } from 'class-validator';
import { EstadoEvento } from '../entities/evento.entity';

export class UpdateEventoEstadoDto {
  @IsIn(['programado', 'en_curso', 'finalizado', 'cancelado'])
  estado!: EstadoEvento;
}