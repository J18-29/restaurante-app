import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ComandaService } from './comanda.service';
import { CrearComandaDto } from './dto/crear-comanda.dto';
import { CrearComandaItemDto } from './dto/crear-comanda-item.dto';
import { ActualizarEstadoComandaDto } from './dto/actualizar-estado-comanda.dto';

@Controller('comandas')
export class ComandaController {
  constructor(private readonly comandaService: ComandaService) {}

  @Post()
  crear(@Body() dto: CrearComandaDto) {
    return this.comandaService.crear(dto);
  }

  @Get()
  listar() {
    return this.comandaService.listar();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.comandaService.buscarPorId(id);
  }

  @Post(':id/items')
  agregarItem(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CrearComandaItemDto,
  ) {
    return this.comandaService.agregarItem(id, dto);
  }

  @Patch(':id/estado')
  actualizarEstado(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ActualizarEstadoComandaDto,
  ) {
    return this.comandaService.actualizarEstado(id, dto.estado);
  }
}