import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class MeasurementResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this measurement.',
    pattern: '^Measurement/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this measurement.',
        pattern: '^Measurement/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "Measurement" for Measurement entities.',
    enum: ['Measurement'],
  })
  entityType: 'Measurement';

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
    description: 'ID of the metric measured.',
    pattern: '^Metric/[^/\\s]+$',
  })
  metricId: string;

  @ApiProperty({ description: 'Version of the measurement procedure used.' })
  methodologyVersion: string;

  @ApiProperty({
    description: 'ID of the entity measured.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  subjectId: string;

  @ApiProperty({
    description: 'Start of the measured period.',
    format: 'date-time',
  })
  periodStart: string;

  @ApiProperty({
    description: 'End of the measured period.',
    format: 'date-time',
  })
  periodEnd: string;

  @ApiProperty({ description: 'Observed or calculated value of the metric.' })
  value: number;

  @ApiPropertyOptional({ description: 'Confidence in the measured value.' })
  confidence?: number;

  @ApiPropertyOptional({
    description: 'Extent of the intended population or scope covered.',
  })
  coverage?: number;

  @ApiPropertyOptional({
    description: 'Number of observations sampled.',
    minimum: 0,
  })
  sampleSize?: number;

  @ApiPropertyOptional({ description: 'Whether the value is an estimate.' })
  estimated?: boolean;

  @ApiPropertyOptional({
    description:
      'IDs of observations or other entities supporting this measurement.',
    uniqueItems: true,
    type: [String],
  })
  sourceIds?: Array<string>;

  @ApiPropertyOptional({
    description: 'Expanded entities referenced by sourceIds.',
    readOnly: true,
    type: 'array',
    items: {
      type: 'object',
      description:
        'Abstract base schema for IFS entities. Concrete schemas define their own entityType and ID prefix.',
      required: ['id', 'entityType', 'entityDocumentationUrl', 'createdAt'],
      additionalProperties: true,
      properties: {
        id: {
          type: 'string',
          description:
            'Globally unique entity identifier in EntityType/ID form.',
          pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
        },
        entityType: {
          type: 'string',
          description:
            'Entity type discriminator, fixed by the concrete entity schema.',
        },
        basedOn: {
          type: 'string',
          description: 'Id of the object this object is derived from.',
          pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
        },
        entityDocumentationUrl: {
          type: 'string',
          description: 'URL for documentation about this entity type.',
          format: 'uri',
        },
        documentationUrl: {
          type: 'string',
          description: 'URL for documentation about this object instance',
          format: 'uri',
        },
        createdAt: {
          type: 'string',
          description: 'Timestamp when this entity record was created.',
          format: 'date-time',
        },
        updatedAt: {
          type: 'string',
          description: 'Timestamp when this entity record was last updated.',
          format: 'date-time',
        },
        labelCodes: {
          type: 'array',
          description: 'Label codes associated with this entity.',
          items: { type: 'string' },
        },
      },
    },
  })
  sources?: Array<{
    id: string;
    entityType: string;
    basedOn?: string;
    entityDocumentationUrl: string;
    documentationUrl?: string;
    createdAt: string;
    updatedAt?: string;
    labelCodes?: Array<string>;
    [key: string]: unknown;
  }>;

  @ApiPropertyOptional({
    description: 'ID of the entity that performed the measurement.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  measuredById?: string;

  @ApiProperty({
    description: 'When the measurement was performed.',
    format: 'date-time',
  })
  measuredAt: string;

  @ApiProperty({
    description: 'Verification status of the measured value.',
    enum: ['provisional', 'verified', 'rejected'],
  })
  status: 'provisional' | 'verified' | 'rejected';

  [key: string]: unknown;
}
