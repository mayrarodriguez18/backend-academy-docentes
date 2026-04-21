import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices'; 
import { DocentesService } from './docentes.service';
import { CreateDocenteDto } from './dto/create-docente.dto';
import { UpdateDocenteDto } from './dto/update-docente.dto';

@Controller() 
export class DocentesController {
  constructor(private readonly docentesService: DocentesService) {}
@MessagePattern({ cmd: 'consultar_docentes' })
findAll() {
  return this.docentesService.findAll();
}
@MessagePattern({ cmd: 'buscar_un_docente' })
  findOne(@Payload() data: any) { 
    
    const id = data.id;
    return this.docentesService.findOne(id);
  }

  @MessagePattern({ cmd: 'actualizar_docente' })
  update(@Payload() data: any) {
    const { id, ...updateDocenteDto } = data;
    return this.docentesService.update(id, updateDocenteDto);
  }

  @MessagePattern({ cmd: 'eliminar_docente' })
  remove(@Payload() data: any) {
    return this.docentesService.remove(data.id);
  }
}