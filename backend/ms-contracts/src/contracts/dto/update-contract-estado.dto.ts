import { IsEnum } from 'class-validator';
import { EstadoContrato } from '../entities/contract.entity';

export class UpdateContractEstadoDto {
  @IsEnum(EstadoContrato)
  estado: EstadoContrato;
}