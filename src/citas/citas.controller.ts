import { Body, Controller, Get, Post } from '@nestjs/common';
import { CitasService } from './citas.service.js';
import { CreateCitaDto } from './dto/create-cita.dto.js';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('citas')
@Controller('citas')
@ApiBearerAuth()
export class CitasController {
  constructor(private readonly citasService: CitasService) {}
  @ApiOperation({ summary: 'crea una cita' })
  @Post()
  create(@Body() dto: CreateCitaDto) {
    return this.citasService.create({
      ...dto,
      fechaCita: new Date(dto.fechaCita),
    });
  }

  @ApiOperation({ summary: 'Lista todas las citas' })
  @Get()
  findAll() {
    return this.citasService.findAll();
  }
}
