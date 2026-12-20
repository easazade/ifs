import { PartialType } from '@nestjs/swagger';
import { CreateWhereDto } from './create-where.dto.js';

export class UpdateWhereDto extends PartialType(CreateWhereDto) {}
