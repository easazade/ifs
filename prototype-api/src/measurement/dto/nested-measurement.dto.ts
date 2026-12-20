import { ApiPropertyOptional } from '@nestjs/swagger';

export class NestedMeasurementDto {
  @ApiPropertyOptional({
    description:
      'Existing entity ID, or omit/use null or an empty string to create a new entity. An ID-only object links an existing entity; other supplied fields are merged or created.',
    nullable: true,
  })
  id?: string | null;

  @ApiPropertyOptional({
    description:
      'Entity type discriminator. Always "Measurement" for Measurement entities.',
    enum: ['Measurement'],
  })
  entityType?: 'Measurement';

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

  @ApiPropertyOptional({
    description: 'ID of the metric measured.',
    pattern: '^Metric/[^/\\s]+$',
  })
  metricId?: string;

  @ApiPropertyOptional({
    description: 'Version of the measurement procedure used.',
  })
  methodologyVersion?: string;

  @ApiPropertyOptional({
    description: 'ID of the entity measured.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  subjectId?: string;

  @ApiPropertyOptional({
    description: 'Start of the measured period.',
    format: 'date-time',
  })
  periodStart?: string;

  @ApiPropertyOptional({
    description: 'End of the measured period.',
    format: 'date-time',
  })
  periodEnd?: string;

  @ApiPropertyOptional({
    description: 'Observed or calculated value of the metric.',
  })
  value?: number;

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
    description: 'ID of the entity that performed the measurement.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  measuredById?: string;

  @ApiPropertyOptional({
    description: 'When the measurement was performed.',
    format: 'date-time',
  })
  measuredAt?: string;

  @ApiPropertyOptional({
    description: 'Verification status of the measured value.',
    enum: ['provisional', 'verified', 'rejected'],
  })
  status?: 'provisional' | 'verified' | 'rejected';

  [key: string]: unknown;
}
