import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AssessmentWeightResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this assessment weight.',
    pattern: '^AssessmentWeight/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this assessment weight.',
        pattern: '^AssessmentWeight/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "AssessmentWeight" for AssessmentWeight entities.',
    enum: ['AssessmentWeight'],
  })
  entityType: 'AssessmentWeight';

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
    description: 'Identifier of the parent Assessment.',
    pattern: '^Assessment/[^/\\s]+$',
  })
  assessmentId: string;

  @ApiProperty({
    description: 'ID of the metric being weighted.',
    pattern: '^Metric/[^/\\s]+$',
  })
  metricId: string;

  @ApiProperty({
    description: "Weight applied to the metric's measured value.",
  })
  weight: number;

  [key: string]: unknown;
}
