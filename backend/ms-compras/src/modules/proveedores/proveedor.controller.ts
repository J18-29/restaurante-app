import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ProveedorService } from './proveedor.service';
import { CreateProveedorDto } from './dto/crear-proveedor.dto';
import { ActualizarProveedorDto } from './dto/actualizar-proveedor.dto';

@Controller('proveedores')
export class ProveedorController {
  constructor(private readonly proveedorService: ProveedorService) {}

  @Post()
  crear(@Body() dto: CreateProveedorDto) {
    return this.proveedorService.crear(dto);
  }

  @Get()
  listar() {
    return this.proveedorService.listar();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.proveedorService.buscarPorId(id);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ActualizarProveedorDto,
  ) {
    return this.proveedorService.actualizar(id, dto);
  }
  @Delete(':id')
eliminar(@Param('id', ParseIntPipe) id: number): Promise<void> {
  return this.proveedorService.eliminar(id);
}
}