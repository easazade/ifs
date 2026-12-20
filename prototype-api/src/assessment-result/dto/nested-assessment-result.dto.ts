import { ApiPropertyOptional } from '@nestjs/swagger';

export class NestedAssessmentResultDto {
  @ApiPropertyOptional({
    description:
      'Existing entity ID, or omit/use null or an empty string to create a new entity. An ID-only object links an existing entity; other supplied fields are merged or created.',
    nullable: true,
  })
  id?: string | null;

  @ApiPropertyOptional({
    description:
      'Entity type discriminator. Always "AssessmentResult" for AssessmentResult entities.',
    enum: ['AssessmentResult'],
  })
  entityType?: 'AssessmentResult';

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
    description: 'ID of the assessment applied.',
    pattern: '^Assessment/[^/\\s]+$',
  })
  assessmentId?: string;

  @ApiPropertyOptional({ description: 'Version of the assessment applied.' })
  assessmentVersion?: string;

  @ApiPropertyOptional({
    description: 'IDs of the measurements evaluated.',
    minItems: 1,
    uniqueItems: true,
    type: [String],
  })
  measurementIds?: Array<string>;

  @ApiPropertyOptional({
    description: 'ID of the entity assessed.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  subjectId?: string;

  @ApiPropertyOptional({ description: 'Outcome assigned by the assessment.' })
  status?: string;

  @ApiPropertyOptional({
    description: 'Numeric score produced by the assessment, if applicable.',
  })
  value?: number;

  @ApiPropertyOptional({ description: 'Reason for the assessment outcome.' })
  explanation?: string;

  @ApiPropertyOptional({
    description: 'ID of the entity that performed the assessment.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  assessedById?: string;

  @ApiPropertyOptional({
    description: 'When the assessment was performed.',
    format: 'date-time',
  })
  assessedAt?: string;

  [key: string]: unknown;
}
