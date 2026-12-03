import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { EstadoEvento, TipoEvento } from '../entities/evento.entity';

function normalizarFechaEntrada(value: unknown): unknown {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  if (!trimmed) return value;

  // Acepta DD/MM/YYYY o DD/MM/YYYY HH:mm[:ss]
  const match =
    /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(
      trimmed,
    );
  if (!match) return value;

  const [
    ,
    diaStr,
    mesStr,
    anioStr,
    horaStr = '00',
    minStr = '00',
    segStr = '00',
  ] = match;

  const dia = Number(diaStr);
  const mes = Number(mesStr);
  const anio = Number(anioStr);
  const hora = Number(horaStr);
  const minuto = Number(minStr);
  const segundo = Number(segStr);

  const fecha = new Date(
    Date.UTC(anio, mes - 1, dia, hora, minuto, segundo, 0),
  );
  if (Number.isNaN(fecha.getTime())) return value;

  return fecha.toISOString();
}

export class CreateEventoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  titulo!: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsIn(['presentacion_plato', 'concierto', 'cata', 'tematico', 'otro'])
  tipo?: TipoEvento;

  @IsOptional()
  @Transform(({ value }) => normalizarFechaEntrada(value))
  @IsDateString()
  fechaInicio?: string;

  @IsOptional()
  @Transform(({ value }) => normalizarFechaEntrada(value))
  @IsDateString()
  fechaFin?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  ubicacion?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  aforoMaximo?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  precioEntrada?: number;

  @IsOptional()
  @IsBoolean()
  publicado?: boolean;

  @IsOptional()
  @IsIn(['programado', 'en_curso', 'finalizado', 'cancelado'])
  estado?: EstadoEvento;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  productId?: number;
}