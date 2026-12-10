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
import { ContractsService } from './contracts.service';
import { CreateContractDto } from './dto/create-contract.dto';
import { UpdateContractEstadoDto } from './dto/update-contract-estado.dto';
import { EstadoContrato, TipoContrato } from './entities/contract.entity';

@Controller('contracts')
export class ContractsController {
  constructor(private readonly contractsService: ContractsService) {}

  @Post()
  create(@Body() dto: CreateContractDto) {
    return this.contractsService.create(dto);
  }

  @Get()
  findAll(
    @Query('tipo') tipo?: TipoContrato,
    @Query('estado') estado?: EstadoContrato,
  ) {
    return this.contractsService.findAll(tipo, estado);
  }

  @Get('servicios/estado')
  checkServices() {
    return this.contractsService.checkMicroservicesHealth();
  }

  @Get(':id/coordinacion')
  getCoordination(@Param('id', ParseIntPipe) id: number) {
    return this.contractsService.getCoordinationSummary(id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.contractsService.findOne(id);
  }

  @Patch(':id/estado')
  updateEstado(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateContractEstadoDto,
  ) {
    return this.contractsService.updateEstado(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.contractsService.remove(id);
  }
}