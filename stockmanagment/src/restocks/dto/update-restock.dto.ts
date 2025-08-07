import { PartialType } from '@nestjs/mapped-types';
import { CreateRestockDto } from './create-restock.dto';

export class UpdateRestockDto extends PartialType(CreateRestockDto) {}
