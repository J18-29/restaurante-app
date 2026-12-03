import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductoDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  precio: number;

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