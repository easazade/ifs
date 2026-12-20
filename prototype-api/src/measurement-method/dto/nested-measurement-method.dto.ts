import { ApiPropertyOptional } from '@nestjs/swagger';
import { NestedMeasurementCalculationDto } from '../../measurement-calculation/dto/nested-measurement-calculation.dto.js';
import { NestedMeasurementInputDto } from '../../measurement-input/dto/nested-measurement-input.dto.js';

export class NestedMeasurementMethodDto {
  @ApiPropertyOptional({
    description:
      'Existing entity ID, or omit/use null or an empty string to create a new entity. An ID-only object links an existing entity; other supplied fields are merged or created.',
    nullable: true,
  })
  id?: string | null;

  @ApiPropertyOptional({
    description:
      'Entity type discriminator. Always "MeasurementMethod" for MeasurementMethod entities.',
    enum: ['MeasurementMethod'],
  })
  entityType?: 'MeasurementMethod';

  @ApiPropertyOptional({
    description: 'Id of the object this object is derived from.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  basedOn?: string;

  @ApiPropertyOptional({
    description: 'URL for documentation about this entity type.',
    format: 'uri',
  })
  entityDocumentationUrl?: string;

  @ApiPropertyOptional({
    description: 'URL for documentation about this object instance',
    format: 'uri',
  })
  documentationUrl?: string;

  @ApiPropertyOptional({
    description: 'Timestamp when this entity record was created.',
    format: 'date-time',
  })
  createdAt?: string;

  @ApiPropertyOptional({
    description: 'Timestamp when this entity record was last updated.',
    format: 'date-time',
  })
  updatedAt?: string;

  @ApiPropertyOptional({
    description: 'Label codes associated with this entity.',
    type: [String],
  })
  labelCodes?: Array<string>;

  @ApiPropertyOptional({ description: 'Name of the measurement method.' })
  name?: string;

  @ApiPropertyOptional({
    description: 'Purpose and scope of the measurement method.',
  })
  description?: string;

  @ApiPropertyOptional({
    description: 'Inputs needed to calculate the measured value.',
    minItems: 1,
    type: () => [NestedMeasurementInputDto],
  })
  inputs?: Array<NestedMeasurementInputDto>;

  @ApiPropertyOptional({
    description:
      'Procedure for converting collected inputs into a measured value.',
    type: () => NestedMeasurementCalculationDto,
  })
  calculation?: NestedMeasurementCalculationDto;

  [key: string]: unknown;
}
