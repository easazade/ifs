import { ApiPropertyOptional } from '@nestjs/swagger';
import { NestedAssessmentRuleDto } from '../../assessment-rule/dto/nested-assessment-rule.dto.js';
import { NestedAssessmentWeightDto } from '../../assessment-weight/dto/nested-assessment-weight.dto.js';

export class NestedAssessmentDto {
  @ApiPropertyOptional({
    description:
      'Existing entity ID, or omit/use null or an empty string to create a new entity. An ID-only object links an existing entity; other supplied fields are merged or created.',
    nullable: true,
  })
  id?: string | null;

  @ApiPropertyOptional({
    description:
      'Entity type discriminator. Always "Assessment" for Assessment entities.',
    enum: ['Assessment'],
  })
  entityType?: 'Assessment';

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

  @ApiPropertyOptional({ description: 'Name of the assessment.' })
  name?: string;

  @ApiPropertyOptional({ description: 'Purpose and scope of the assessment.' })
  description?: string;

  @ApiPropertyOptional({
    description: 'IDs of the metrics required for evaluation.',
    minItems: 1,
    type: [String],
  })
  metricIds?: Array<string>;

  @ApiPropertyOptional({
    description: 'How the measurement values are evaluated.',
    enum: ['threshold', 'range', 'weighted', 'formula'],
  })
  methodType?: 'threshold' | 'range' | 'weighted' | 'formula';

  @ApiPropertyOptional({
    description: 'Comparisons required for threshold and range assessments.',
    minItems: 1,
    type: () => [NestedAssessmentRuleDto],
  })
  rules?: Array<NestedAssessmentRuleDto>;

  @ApiPropertyOptional({
    description: 'Metric weights required for weighted assessments.',
    minItems: 1,
    type: () => [NestedAssessmentWeightDto],
  })
  weights?: Array<NestedAssessmentWeightDto>;

  @ApiPropertyOptional({
    description: 'Expression required for formula assessments.',
    minLength: 1,
  })
  formula?: string;

  @ApiPropertyOptional({
    description: 'Version of this assessment definition.',
  })
  version?: string;

  [key: string]: unknown;
}
