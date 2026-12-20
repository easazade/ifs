import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AssessmentRuleResponseDto } from '../../assessment-rule/dto/assessment-rule-response.dto.js';
import { AssessmentWeightResponseDto } from '../../assessment-weight/dto/assessment-weight-response.dto.js';

export class AssessmentResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this assessment.',
    pattern: '^Assessment/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this assessment.',
        pattern: '^Assessment/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "Assessment" for Assessment entities.',
    enum: ['Assessment'],
  })
  entityType: 'Assessment';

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

  @ApiProperty({ description: 'Name of the assessment.' })
  name: string;

  @ApiPropertyOptional({ description: 'Purpose and scope of the assessment.' })
  description?: string;

  @ApiProperty({
    description: 'IDs of the metrics required for evaluation.',
    minItems: 1,
    type: [String],
  })
  metricIds: Array<string>;

  @ApiProperty({
    description: 'How the measurement values are evaluated.',
    enum: ['threshold', 'range', 'weighted', 'formula'],
  })
  methodType: 'threshold' | 'range' | 'weighted' | 'formula';

  @ApiPropertyOptional({
    description: 'Comparisons required for threshold and range assessments.',
    minItems: 1,
    type: () => [AssessmentRuleResponseDto],
  })
  rules?: Array<AssessmentRuleResponseDto | { id: string }>;

  @ApiPropertyOptional({
    description: 'Metric weights required for weighted assessments.',
    minItems: 1,
    type: () => [AssessmentWeightResponseDto],
  })
  weights?: Array<AssessmentWeightResponseDto | { id: string }>;

  @ApiPropertyOptional({
    description: 'Expression required for formula assessments.',
    minLength: 1,
  })
  formula?: string;

  @ApiProperty({ description: 'Version of this assessment definition.' })
  version: string;

  [key: string]: unknown;
}
