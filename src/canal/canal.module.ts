import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CanalService } from './canal.service';
import { CanalController } from './canal.controller';
import { Canal } from './canal.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Canal])],
  providers: [CanalService],
  controllers: [CanalController],
})
export class CanalModule {}
