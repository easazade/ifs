import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { WhenResponseDto } from '../../when/dto/when-response.dto.js';

export class MeasurementCalculationResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this measurement calculation.',
    pattern: '^MeasurementCalculation/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description:
          'Globally unique identifier for this measurement calculation.',
        pattern: '^MeasurementCalculation/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "MeasurementCalculation" for MeasurementCalculation entities.',
    enum: ['MeasurementCalculation'],
  })
  entityType: 'MeasurementCalculation';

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

  @ApiProperty({
    description: 'How the calculation is performed.',
    enum: ['manual', 'function', 'intelligence'],
  })
  way: 'manual' | 'function' | 'intelligence';

  @ApiPropertyOptional({
    description: 'Instructions for performing the calculation.',
  })
  instructions?: string;

  @ApiPropertyOptional({
    description: 'Formula applied to the collected inputs.',
  })
  formula?: string;

  @ApiPropertyOptional({
    description: 'ID of the function used for the calculation.',
    pattern: '^Function/[^/\\s]+$',
  })
  functionId?: string;

  @ApiPropertyOptional({
    description: 'ID of the intelligence used for the calculation.',
    pattern: '^Intelligence/[^/\\s]+$',
  })
  intelligenceId?: string;

  @ApiPropertyOptional({
    description:
      'Schedule for calculating the measured value, independent of input collection.',
    type: () => WhenResponseDto,
  })
  when?: WhenResponseDto | { id: string };

  [key: string]: unknown;
}
