import { PartialType } from '@nestjs/swagger';
import { CreateMeasurementInputDto } from './create-measurement-input.dto.js';

export class UpdateMeasurementInputDto extends PartialType(
  CreateMeasurementInputDto,
) {}
