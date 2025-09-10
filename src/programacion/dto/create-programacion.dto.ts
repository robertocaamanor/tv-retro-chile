import { IsNotEmpty, IsOptional, IsString, IsInt } from 'class-validator';

export class CreateProgramacionDto {
  @IsNotEmpty()
  @IsInt()
  id_canal: number;

  @IsNotEmpty()
  @IsString()
  dia: string;

  @IsNotEmpty()
  @IsString()
  hora: string;

  @IsNotEmpty()
  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;
}
