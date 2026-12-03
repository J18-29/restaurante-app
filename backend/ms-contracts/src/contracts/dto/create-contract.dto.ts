import {
  IsArray,
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { EstadoContrato, TipoContrato } from '../entities/contract.entity';

export class CreateContractDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  titulo: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsEnum(TipoContrato)
  tipo?: TipoContrato;

  @IsOptional()
  @IsEnum(EstadoContrato)
  estado?: EstadoContrato;

  @IsDateString()
  fechaInicio: string;

  @IsOptional()
  @IsDateString()
  fechaFin?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  importeTotal?: number;

  @IsOptional()
  @IsInt()
  empleadoId?: number;

  @IsOptional()
  @IsInt()
  clienteId?: number;

  @IsOptional()
  @IsInt()
  productoId?: number;

  @IsOptional()
  @IsInt()
  comandaId?: number;

  @IsOptional()
  @IsInt()
  compraId?: number;

  @IsOptional()
  @IsInt()
  eventoId?: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  serviciosVinculados?: string[];
}