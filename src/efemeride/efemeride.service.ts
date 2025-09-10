import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Efemeride } from './efemeride.entity';

@Injectable()
export class EfemerideService {
	constructor(
		@InjectRepository(Efemeride)
		private readonly efemerideRepository: Repository<Efemeride>,
	) {}

	create(data: Partial<Efemeride>): Promise<Efemeride> {
		const efemeride = this.efemerideRepository.create(data);
		return this.efemerideRepository.save(efemeride);
	}

	findAll(): Promise<Efemeride[]> {
		return this.efemerideRepository.find();
	}

	async findOne(id: number): Promise<Efemeride> {
		const efemeride = await this.efemerideRepository.findOneBy({ id });
		if (!efemeride) throw new NotFoundException('Efeméride no encontrada');
		return efemeride;
	}

	async update(id: number, data: Partial<Efemeride>): Promise<Efemeride> {
		const efemeride = await this.efemerideRepository.findOneBy({ id });
		if (!efemeride) throw new NotFoundException('Efeméride no encontrada');
		Object.assign(efemeride, data);
		return this.efemerideRepository.save(efemeride);
	}

	async remove(id: number): Promise<void> {
		const result = await this.efemerideRepository.delete(id);
		if (result.affected === 0) throw new NotFoundException('Efeméride no encontrada');
	}
}
