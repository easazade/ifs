import { PartialType } from '@nestjs/swagger';
import { CreateIntelligenceDto } from './create-intelligence.dto.js';

export class UpdateIntelligenceDto extends PartialType(CreateIntelligenceDto) {}
