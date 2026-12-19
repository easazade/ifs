import { PartialType } from '@nestjs/swagger';
import { CreateMeasurementCalculationDto } from './create-measurement-calculation.dto.js';

export class UpdateMeasurementCalculationDto extends PartialType(
  CreateMeasurementCalculationDto,
) {}
