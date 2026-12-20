import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { WhenResponseDto } from '../../when/dto/when-response.dto.js';

export class MeasurementCollectionResponseDto {
  @ApiProperty({
    description:
      'Globally unique identifier for this measurement collection procedure.',
    pattern: '^MeasurementCollection/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description:
          'Globally unique identifier for this measurement collection procedure.',
        pattern: '^MeasurementCollection/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "MeasurementCollection" for MeasurementCollection entities.',
    enum: ['MeasurementCollection'],
  })
  entityType: 'MeasurementCollection';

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

  @ApiProperty({ description: 'Instructions for obtaining the input.' })
  method: string;

  @ApiPropertyOptional({
    description: 'Schedule for collecting the input.',
    type: () => WhenResponseDto,
  })
  when?: WhenResponseDto | { id: string };

  [key: string]: unknown;
}
