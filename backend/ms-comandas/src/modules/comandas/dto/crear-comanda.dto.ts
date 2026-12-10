import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsInt, Min, ValidateNested } from 'class-validator';
import { CrearComandaItemDto } from './crear-comanda-item.dto';

export class CrearComandaDto {
  @IsInt()
  @Min(1)
  tableId!: number;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CrearComandaItemDto)
  items!: CrearComandaItemDto[];
}