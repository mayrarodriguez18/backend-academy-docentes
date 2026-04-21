import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDocenteDto } from './dto/create-docente.dto';
import { UpdateDocenteDto } from './dto/update-docente.dto';
import { Docente } from './entities/docente.entity';

@Injectable()
export class DocentesService {
  constructor(
    @InjectRepository(Docente)
    private readonly docenteRepository: Repository<Docente>,
  ) {}

  async create(createDocenteDto: CreateDocenteDto) {
    const nuevoDocente = this.docenteRepository.create(createDocenteDto);
    return await this.docenteRepository.save(nuevoDocente);
  }

  async findAll() {
    return await this.docenteRepository.find();
  }

  async findOne(id: number) {
    const docente = await this.docenteRepository.findOneBy({ id });
    if (!docente) throw new NotFoundException(`Docente con id ${id} no encontrado`);
    return docente;
  }

  async update(id: number, updateDocenteDto: UpdateDocenteDto) {
    const docente = await this.docenteRepository.preload({
      id: id,
      ...updateDocenteDto,
    });
    if (!docente) throw new NotFoundException(`Docente con id ${id} no puede actualizarse`);
    return await this.docenteRepository.save(docente);
  }

  async remove(id: number) {
    const docente = await this.findOne(id);
    return await this.docenteRepository.remove(docente);
  }
}