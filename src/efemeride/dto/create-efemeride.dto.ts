import { IsNotEmpty, IsOptional, IsString, IsDateString } from 'class-validator';

export class CreateEfemerideDto {
  @IsNotEmpty()
  @IsDateString()
  fecha: string;

  @IsNotEmpty()
  @IsString()
  titulo: string;

  @IsOptional()
  @IsString()
  descripcion?: string;
}
