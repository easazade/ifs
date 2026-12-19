import { PartialType } from '@nestjs/swagger';
import { CreateMeasurementCollectionDto } from './create-measurement-collection.dto.js';

export class UpdateMeasurementCollectionDto extends PartialType(
  CreateMeasurementCollectionDto,
) {}
