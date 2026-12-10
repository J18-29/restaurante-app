import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { MesaService } from './mesa.service';
import { CrearMesaDto } from './dto/crear-mesa.dto';
import { ActualizarEstadoMesaDto } from './dto/actualizar-estado-mesa.dto';

@Controller('mesas')
export class MesaController {
  constructor(private readonly mesaService: MesaService) {}

  @Post()
  crear(@Body() dto: CrearMesaDto) {
    return this.mesaService.crear(dto);
  }

  @Get()
  listar() {
    return this.mesaService.listar();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.mesaService.buscarPorId(id);
  }

 @Patch(':id/estado')
  actualizarEstado(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ActualizarEstadoMesaDto,
  ) {
    return this.mesaService.actualizarEstado(
      id,
      dto.estado as Parameters<MesaService['actualizarEstado']>[1],
    );
  }
}