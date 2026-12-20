import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MeasurementResponseDto } from '../../measurement/dto/measurement-response.dto.js';

export class AssessmentResultResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this assessment result.',
    pattern: '^AssessmentResult/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this assessment result.',
        pattern: '^AssessmentResult/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "AssessmentResult" for AssessmentResult entities.',
    enum: ['AssessmentResult'],
  })
  entityType: 'AssessmentResult';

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
    description: 'ID of the assessment applied.',
    pattern: '^Assessment/[^/\\s]+$',
  })
  assessmentId: string;

  @ApiProperty({ description: 'Version of the assessment applied.' })
  assessmentVersion: string;

  @ApiProperty({
    description: 'IDs of the measurements evaluated.',
    minItems: 1,
    uniqueItems: true,
    type: [String],
  })
  measurementIds: Array<string>;

  @ApiPropertyOptional({
    description: 'Expanded entities referenced by measurementIds.',
    readOnly: true,
    type: () => [MeasurementResponseDto],
  })
  measurements?: Array<MeasurementResponseDto | { id: string }>;

  @ApiProperty({
    description: 'ID of the entity assessed.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  subjectId: string;

  @ApiProperty({ description: 'Outcome assigned by the assessment.' })
  status: string;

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

  @ApiProperty({
    description: 'When the assessment was performed.',
    format: 'date-time',
  })
  assessedAt: string;

  [key: string]: unknown;
}
