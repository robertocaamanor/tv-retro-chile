import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EfemerideService } from './efemeride.service';
import { EfemerideController } from './efemeride.controller';
import { Efemeride } from './efemeride.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Efemeride])],
  providers: [EfemerideService],
  controllers: [EfemerideController],
})
export class EfemerideModule {}
