import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Canal } from './canal/canal.entity';
import { Programacion } from './programacion/programacion.entity';
import { Efemeride } from './efemeride/efemeride.entity';
import { CanalModule } from './canal/canal.module';
import { ProgramacionModule } from './programacion/programacion.module';
import { EfemerideModule } from './efemeride/efemeride.module';
import * as dotenv from 'dotenv';
dotenv.config();

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST,
      port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
      username: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
      entities: [Canal, Programacion, Efemeride],
      synchronize: false,
      autoLoadEntities: true,
    }),
    CanalModule,
    ProgramacionModule,
    EfemerideModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
