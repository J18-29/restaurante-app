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
import { OrdenCompraService } from './orden-compra.service';
import { CrearOrdenCompraDto } from './dto/crear-orden-compra.dto';
import { ActualizarOrdenCompraDto } from './dto/actualizar-orden-compra.dto';

@Controller('ordenes-compra')
export class OrdenCompraController {
  constructor(private readonly ordenCompraService: OrdenCompraService) {}

  @Post()
  crear(@Body() dto: CrearOrdenCompraDto) {
    return this.ordenCompraService.crear(dto);
  }

  @Get()
  listar() {
    return this.ordenCompraService.listar();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.ordenCompraService.buscarPorId(id);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ActualizarOrdenCompraDto,
  ) {
    return this.ordenCompraService.actualizar(id, dto);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.ordenCompraService.eliminar(id);
  }
}