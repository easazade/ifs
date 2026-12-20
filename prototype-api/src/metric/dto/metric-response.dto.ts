import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MeasurementMethodResponseDto } from '../../measurement-method/dto/measurement-method-response.dto.js';

export class MetricResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this metric.',
    pattern: '^Metric/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this metric.',
        pattern: '^Metric/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "Metric" for Metric entities.',
    enum: ['Metric'],
  })
  entityType: 'Metric';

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

  @ApiProperty({ description: 'Name of the metric.' })
  name: string;

  @ApiProperty({ description: 'Description of the metric.' })
  description: string;

  @ApiProperty({
    description: 'Type of measurement defined by this metric.',
    enum: ['count', 'ratio', 'rate', 'duration', 'score', 'composite'],
  })
  measurementType:
    'count' | 'ratio' | 'rate' | 'duration' | 'score' | 'composite';

  @ApiPropertyOptional({
    description:
      'IDs of component metrics. Required for composite measurements.',
    minItems: 1,
    uniqueItems: true,
    type: [String],
  })
  compositionItemIds?: Array<string>;

  @ApiPropertyOptional({
    description: 'Expanded entities referenced by compositionItemIds.',
    readOnly: true,
    type: () => [MetricResponseDto],
  })
  compositionItems?: Array<MetricResponseDto | { id: string }>;

  @ApiProperty({
    description: 'Method used to measure this metric.',
    type: () => MeasurementMethodResponseDto,
  })
  measurementMethod: MeasurementMethodResponseDto | { id: string };

  [key: string]: unknown;
}
