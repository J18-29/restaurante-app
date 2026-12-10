import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CrearOrdenCompraDto {
  @IsInt()
  @Min(1)
  @Type(() => Number)
  supplierId!: number;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  costo?: number;
}