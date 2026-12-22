import { ApiPropertyOptional } from '@nestjs/swagger';

export class NestedAssessmentRuleDto {
  @ApiPropertyOptional({
    description:
      'Existing entity ID, or omit/use null or an empty string to create a new entity. An ID-only object links an existing entity; other supplied fields are merged or created.',
    nullable: true,
  })
  id?: string | null;

  @ApiPropertyOptional({
    description:
      'Entity type discriminator. Always "AssessmentRule" for AssessmentRule entities.',
    enum: ['AssessmentRule'],
  })
  entityType?: 'AssessmentRule';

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
    description: 'Identifier of the parent Assessment.',
    pattern: '^Assessment/[^/\\s]+$',
  })
  assessmentId?: string;

  @ApiPropertyOptional({
    description: 'ID of the metric to compare.',
    pattern: '^Metric/[^/\\s]+$',
  })
  metricId?: string;

  @ApiPropertyOptional({
    description: 'Comparison applied to the measured value.',
    enum: ['>', '>=', '<', '<=', '==', 'between'],
  })
  operator?: '>' | '>=' | '<' | '<=' | '==' | 'between';

  @ApiPropertyOptional({
    description: 'Comparison threshold or lower bound for between.',
  })
  value?: number;

  @ApiPropertyOptional({ description: 'Upper bound required for between.' })
  upperValue?: number;

  @ApiPropertyOptional({
    description: 'Status assigned when the comparison succeeds.',
  })
  result?: string;

  [key: string]: unknown;
}
