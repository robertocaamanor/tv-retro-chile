import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe, UsePipes, ValidationPipe } from '@nestjs/common';
import { EfemerideService } from './efemeride.service';
import { CreateEfemerideDto } from './dto/create-efemeride.dto';
import { UpdateEfemerideDto } from './dto/update-efemeride.dto';

@Controller('efemeride')
export class EfemerideController {
	constructor(private readonly efemerideService: EfemerideService) {}

	@Post()
	@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
	create(@Body() data: CreateEfemerideDto) {
		return this.efemerideService.create(data);
	}

	@Get()
	findAll() {
		return this.efemerideService.findAll();
	}

	@Get(':id')
	findOne(@Param('id', ParseIntPipe) id: number) {
		return this.efemerideService.findOne(id);
	}

	@Put(':id')
	@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
	update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateEfemerideDto) {
		return this.efemerideService.update(id, data);
	}

	@Delete(':id')
	remove(@Param('id', ParseIntPipe) id: number) {
		return this.efemerideService.remove(id);
	}
}
