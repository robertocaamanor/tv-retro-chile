import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Canal } from './canal.entity';

@Injectable()
export class CanalService {
	constructor(
		@InjectRepository(Canal)
		private readonly canalRepository: Repository<Canal>,
	) {}

	create(data: Partial<Canal>): Promise<Canal> {
		const canal = this.canalRepository.create(data);
		return this.canalRepository.save(canal);
	}

	findAll(): Promise<Canal[]> {
		return this.canalRepository.find();
	}

		async findOne(id: number): Promise<Canal> {
			const canal = await this.canalRepository.findOneBy({ id });
			if (!canal) throw new NotFoundException('Canal no encontrado');
			return canal;
		}

	async update(id: number, data: Partial<Canal>): Promise<Canal> {
		const canal = await this.canalRepository.findOneBy({ id });
		if (!canal) throw new NotFoundException('Canal no encontrado');
		Object.assign(canal, data);
		return this.canalRepository.save(canal);
	}

	async remove(id: number): Promise<void> {
		const result = await this.canalRepository.delete(id);
		if (result.affected === 0) throw new NotFoundException('Canal no encontrado');
	}
}
