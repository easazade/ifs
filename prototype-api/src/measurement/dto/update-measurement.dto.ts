import { PartialType } from '@nestjs/swagger';
import { CreateMeasurementDto } from './create-measurement.dto.js';

export class UpdateMeasurementDto extends PartialType(CreateMeasurementDto) {}
