import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateProductoDto {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  precio?: number;

  @IsOptional()
  @IsBoolean({ message: 'disponible debe ser un valor booleano' })
  disponible?: boolean;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'category_id debe ser un número entero' })
  category_id?: number;

  @IsOptional()
  @IsString()
  categoria?: string;
}