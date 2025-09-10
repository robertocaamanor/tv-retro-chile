import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Programacion } from './programacion.entity';
import { Canal } from '../canal/canal.entity';

@Injectable()
export class ProgramacionService {
	constructor(
		@InjectRepository(Programacion)
		private readonly programacionRepository: Repository<Programacion>,
	) {}

	create(data: Partial<Programacion>): Promise<Programacion> {
		const programacion = this.programacionRepository.create(data);
		return this.programacionRepository.save(programacion);
	}

	findAll(): Promise<Programacion[]> {
		return this.programacionRepository.find({ relations: ['canal'] });
	}

	async findOne(id: number): Promise<Programacion> {
		const programacion = await this.programacionRepository.findOne({ where: { id }, relations: ['canal'] });
		if (!programacion) throw new NotFoundException('Programación no encontrada');
		return programacion;
	}

	async update(id: number, data: Partial<Programacion>): Promise<Programacion> {
		const programacion = await this.programacionRepository.findOneBy({ id });
		if (!programacion) throw new NotFoundException('Programación no encontrada');
		Object.assign(programacion, data);
		return this.programacionRepository.save(programacion);
	}

	async remove(id: number): Promise<void> {
		const result = await this.programacionRepository.delete(id);
		if (result.affected === 0) throw new NotFoundException('Programación no encontrada');
	}
}
