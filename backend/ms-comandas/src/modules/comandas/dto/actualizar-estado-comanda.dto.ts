import { IsIn } from 'class-validator';
import { EstadoComanda } from '../entities/comanda.entity';

export class ActualizarEstadoComandaDto {
  @IsIn(['pendiente', 'en_preparacion', 'listo', 'servido', 'pagado'])
  estado!: EstadoComanda;
}