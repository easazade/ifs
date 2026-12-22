import { ApiPropertyOptional } from '@nestjs/swagger';
import { NestedWhenDto } from '../../when/dto/nested-when.dto.js';
import { NestedWhereDto } from '../../where/dto/nested-where.dto.js';

export class NestedTaskDto {
  @ApiPropertyOptional({
    description:
      'Existing entity ID, or omit/use null or an empty string to create a new entity. An ID-only object links an existing entity; other supplied fields are merged or created.',
    nullable: true,
  })
  id?: string | null;

  @ApiPropertyOptional({
    description: 'Entity type discriminator. Always "Task" for Task entities.',
    enum: ['Task'],
  })
  entityType?: 'Task';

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

  @ApiPropertyOptional({ description: 'Why this operation is performed.' })
  purpose?: string;

  @ApiPropertyOptional({
    description:
      'ID of the entity this operation belongs to. Membership does not confer authority.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  ownerId?: string;

  @ApiPropertyOptional({
    description: 'Human-readable name of the task.',
    minLength: 1,
  })
  name?: string;

  @ApiPropertyOptional({ description: 'Work the task requires.', minLength: 1 })
  description?: string;

  @ApiPropertyOptional({
    description: 'Result the task is intended to achieve.',
    minLength: 1,
  })
  intendedOutcome?: string;

  @ApiPropertyOptional({
    description: 'How to perform the task.',
    minLength: 1,
  })
  instructions?: string;

  @ApiPropertyOptional({
    description: 'Conditions for considering the task complete.',
    minLength: 1,
  })
  acceptedCriteria?: string;

  @ApiPropertyOptional({
    description: 'One-time or recurring schedule for performing the task.',
    type: () => NestedWhenDto,
  })
  when?: NestedWhenDto;

  @ApiPropertyOptional({
    description: 'Where the task should be performed.',
    type: () => NestedWhereDto,
  })
  where?: NestedWhereDto;

  @ApiPropertyOptional({
    description: 'Version of this task definition.',
    minLength: 1,
  })
  version?: string;

  [key: string]: unknown;
}
