import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateEventoDto } from './dto/create-evento.dto';
import { TipoEvento } from './entities/evento.entity';
import { EventosService } from './eventos.service';
import { UpdateEventoEstadoDto } from './dto/update-evento-estado.dto';

@Controller('eventos')
export class EventosController {
  constructor(private readonly eventosService: EventosService) {}

  @Post()
  create(@Body() dto: CreateEventoDto) {
    return this.eventosService.create(dto);
  }

  @Get()
  findAll(
    @Query('publicado') publicado?: string,
    @Query('tipo') tipo?: TipoEvento,
  ) {
    return this.eventosService.findAll({ publicado, tipo });
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.eventosService.findOne(id);
  }

  @Patch(':id/estado')
  updateEstado(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEventoEstadoDto,
  ) {
    return this.eventosService.updateEstado(id, dto.estado);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.eventosService.remove(id);
  }
}