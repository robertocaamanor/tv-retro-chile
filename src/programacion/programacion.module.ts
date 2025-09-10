import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProgramacionService } from './programacion.service';
import { ProgramacionController } from './programacion.controller';
import { Programacion } from './programacion.entity';
import { Canal } from '../canal/canal.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Programacion, Canal])],
  providers: [ProgramacionService],
  controllers: [ProgramacionController],
})
export class ProgramacionModule {}
