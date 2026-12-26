import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AssessmentResponseDto } from '../../assessment/dto/assessment-response.dto.js';
import { FunctionResponseDto } from '../../function/dto/function-response.dto.js';
import { MeasurementResponseDto } from '../../measurement/dto/measurement-response.dto.js';
import { TaskResponseDto } from '../../task/dto/task-response.dto.js';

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

  @ApiPropertyOptional({
    description: 'Operations whose targetId identifies this metric.',
    readOnly: true,
    type: 'array',
    items: {
      oneOf: [
        { $ref: '#/components/schemas/FunctionResponseDto' },
        { $ref: '#/components/schemas/TaskResponseDto' },
      ],
    },
  })
  operations?: Array<
    FunctionResponseDto | { id: string } | TaskResponseDto | { id: string }
  >;

  @ApiPropertyOptional({
    description: 'Measurements whose subjectId identifies this metric.',
    readOnly: true,
    type: () => [MeasurementResponseDto],
  })
  measurements?: Array<MeasurementResponseDto | { id: string }>;

  @ApiPropertyOptional({
    description: 'Assessments whose subjectId identifies this metric.',
    readOnly: true,
    type: () => [AssessmentResponseDto],
  })
  assessments?: Array<AssessmentResponseDto | { id: string }>;

  [key: string]: unknown;
}
