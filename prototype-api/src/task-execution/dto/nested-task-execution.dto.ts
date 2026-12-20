import { ApiPropertyOptional } from '@nestjs/swagger';
import { NestedChangeDto } from '../../change/dto/nested-change.dto.js';
import { NestedWhereDto } from '../../where/dto/nested-where.dto.js';

export class NestedTaskExecutionDto {
  @ApiPropertyOptional({
    description:
      'Existing entity ID, or omit/use null or an empty string to create a new entity. An ID-only object links an existing entity; other supplied fields are merged or created.',
    nullable: true,
  })
  id?: string | null;

  @ApiPropertyOptional({
    description:
      'Entity type discriminator. Always "TaskExecution" for TaskExecution entities.',
    enum: ['TaskExecution'],
  })
  entityType?: 'TaskExecution';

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
    description: 'ID of the task being performed.',
    pattern: '^Task/[^/\\s]+$',
  })
  taskId?: string;

  @ApiPropertyOptional({
    description:
      'IDs of the members, intelligences, groups, or organizations performing the task.',
    minItems: 1,
    uniqueItems: true,
    type: [String],
  })
  performerIds?: Array<string>;

  @ApiPropertyOptional({
    description: 'Current status of this execution.',
    enum: ['pending', 'in-progress', 'completed', 'failed'],
  })
  status?: 'pending' | 'in-progress' | 'completed' | 'failed';

  @ApiPropertyOptional({
    description: 'Human-readable account of the work and its outcome.',
  })
  report?: string;

  @ApiPropertyOptional({
    description: 'Change proposed by this execution.',
    type: () => NestedChangeDto,
  })
  change?: NestedChangeDto;

  @ApiPropertyOptional({
    description: 'URLs of evidence documenting the work or its outcome.',
    uniqueItems: true,
    type: [String],
  })
  evidenceUrls?: Array<string>;

  @ApiPropertyOptional({ description: 'When work began.', format: 'date-time' })
  startedAt?: string;

  @ApiPropertyOptional({ description: 'When work ended.', format: 'date-time' })
  endedAt?: string;

  @ApiPropertyOptional({
    description: 'Deadline for completing this execution.',
    format: 'date-time',
  })
  dueAt?: string;

  @ApiPropertyOptional({
    description: 'Where this execution takes place.',
    type: () => NestedWhereDto,
  })
  where?: NestedWhereDto;

  [key: string]: unknown;
}
