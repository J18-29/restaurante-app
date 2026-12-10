import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CrearComandaItemDto {
  @IsInt()
  @Min(1)
  productId!: number;

  @IsInt()
  @Min(1)
  cantidad!: number;

  @IsOptional()
  @IsString()
  observaciones?: string;
}