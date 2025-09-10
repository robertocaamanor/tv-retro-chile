import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe, UsePipes, ValidationPipe } from '@nestjs/common';
import { CanalService } from './canal.service';
import { CreateCanalDto } from './dto/create-canal.dto';
import { UpdateCanalDto } from './dto/update-canal.dto';

@Controller('canal')
export class CanalController {
	constructor(private readonly canalService: CanalService) {}

	@Post()
	@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
	create(@Body() data: CreateCanalDto) {
		return this.canalService.create(data);
	}

	@Get()
	findAll() {
		return this.canalService.findAll();
	}

	@Get(':id')
	findOne(@Param('id', ParseIntPipe) id: number) {
		return this.canalService.findOne(id);
	}

	@Put(':id')
	@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
	update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateCanalDto) {
		return this.canalService.update(id, data);
	}

	@Delete(':id')
	remove(@Param('id', ParseIntPipe) id: number) {
		return this.canalService.remove(id);
	}
}
