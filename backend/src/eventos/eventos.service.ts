import { Injectable } from '@nestjs/common';
import { CreateEventoDto } from './dto/create-evento.dto';
import { InjectModel } from '@nestjs/sequelize';
import {Evento} from './entities/evento.entity';
import {Op} from 'sequelize'

@Injectable()
export class EventosService {

  constructor(
    @InjectModel(Evento)
    private eventoModel: typeof Evento,
  ){}

  /* 
  Servicio para crear eventos
  */
  create(createEventoDto: CreateEventoDto) {
    return this.eventoModel.create({
      ...createEventoDto
    });
  }
  /* 
  Servicio para crear traer todos los eventos o
  traer los eventos que el titulo coincida con la busqueda
  */
  findAll(search?: string) {

    if(search){
      return this.eventoModel.findAll({
        where: {
          titulo: {
            [Op.iLike]: `%${search}%`
          }
        }
      });
    }
    return this.eventoModel.findAll();
  }

}
