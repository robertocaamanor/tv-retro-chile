import { PartialType } from '@nestjs/mapped-types';
import { CreateEfemerideDto } from './create-efemeride.dto';

export class UpdateEfemerideDto extends PartialType(CreateEfemerideDto) {}
