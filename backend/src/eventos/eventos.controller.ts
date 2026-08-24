import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { EventosService } from './eventos.service';
import { CreateEventoDto } from './dto/create-evento.dto';

// endpoint de eventos
@Controller('eventos')
export class EventosController {
  constructor(private readonly eventosService: EventosService) {}

  /* 
  Controlador que recibe peticion Post y llama al servicio para crear eventos 
  con su DTO
  */
  @Post()
  create(@Body() createEventoDto: CreateEventoDto) {
    return this.eventosService.create(createEventoDto);
  }

  /*
  Controlador para traer todos los eventos o traer los que su titulo coincida con la busqueda
  */
  @Get()
  findAll(@Query('search') search?: string) {
    return this.eventosService.findAll(search);
  }

}
