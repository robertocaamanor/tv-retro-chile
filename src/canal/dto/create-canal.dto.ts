import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCanalDto {
  @IsNotEmpty()
  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;
}
