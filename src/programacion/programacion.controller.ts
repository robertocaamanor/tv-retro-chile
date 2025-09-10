import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe, UsePipes, ValidationPipe } from '@nestjs/common';
import { ProgramacionService } from './programacion.service';
import { CreateProgramacionDto } from './dto/create-programacion.dto';
import { UpdateProgramacionDto } from './dto/update-programacion.dto';

@Controller('programacion')
export class ProgramacionController {
	constructor(private readonly programacionService: ProgramacionService) {}

	@Post()
	@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
	create(@Body() data: CreateProgramacionDto) {
		return this.programacionService.create(data);
	}

	@Get()
	findAll() {
		return this.programacionService.findAll();
	}

	@Get(':id')
	findOne(@Param('id', ParseIntPipe) id: number) {
		return this.programacionService.findOne(id);
	}

	@Put(':id')
	@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
	update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateProgramacionDto) {
		return this.programacionService.update(id, data);
	}

	@Delete(':id')
	remove(@Param('id', ParseIntPipe) id: number) {
		return this.programacionService.remove(id);
	}
}
