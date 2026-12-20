import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MeasurementCalculationResponseDto } from '../../measurement-calculation/dto/measurement-calculation-response.dto.js';
import { MeasurementInputResponseDto } from '../../measurement-input/dto/measurement-input-response.dto.js';

export class MeasurementMethodResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this measurement method.',
    pattern: '^MeasurementMethod/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this measurement method.',
        pattern: '^MeasurementMethod/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "MeasurementMethod" for MeasurementMethod entities.',
    enum: ['MeasurementMethod'],
  })
  entityType: 'MeasurementMethod';

  @ApiPropertyOptional({
    description: 'Id of the object this object is derived from.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  basedOn?: string;

  @ApiProperty({
    description: 'URL for documentation about this entity type.',
    format: 'uri',
  })
  entityDocumentationUrl: string;

  @ApiPropertyOptional({
    description: 'URL for documentation about this object instance',
    format: 'uri',
  })
  documentationUrl?: string;

  @ApiProperty({
    description: 'Timestamp when this entity record was created.',
    format: 'date-time',
  })
  createdAt: string;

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

  @ApiProperty({ description: 'Name of the measurement method.' })
  name: string;

  @ApiPropertyOptional({
    description: 'Purpose and scope of the measurement method.',
  })
  description?: string;

  @ApiProperty({
    description: 'IDs of the inputs needed to calculate the measured value.',
    minItems: 1,
    uniqueItems: true,
    type: [String],
  })
  inputIds: Array<string>;

  @ApiPropertyOptional({
    description: 'Inputs needed to calculate the measured value.',
    readOnly: true,
    type: () => [MeasurementInputResponseDto],
  })
  inputs?: Array<MeasurementInputResponseDto | { id: string }>;

  @ApiProperty({
    description:
      'Procedure for converting collected inputs into a measured value.',
    type: () => MeasurementCalculationResponseDto,
  })
  calculation: MeasurementCalculationResponseDto | { id: string };

  [key: string]: unknown;
}
