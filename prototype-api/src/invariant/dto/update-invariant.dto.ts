import { PartialType } from '@nestjs/swagger';
import { CreateInvariantDto } from './create-invariant.dto.js';

export class UpdateInvariantDto extends PartialType(CreateInvariantDto) {}
