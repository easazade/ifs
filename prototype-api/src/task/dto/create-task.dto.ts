import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { NestedWhenDto } from '../../when/dto/nested-when.dto.js';
import { NestedWhereDto } from '../../where/dto/nested-where.dto.js';

export class CreateTaskDto {
  @ApiProperty({
    description: 'Globally unique identifier for this task.',
    pattern: '^Task/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this task.',
        pattern: '^Task/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description: 'Entity type discriminator. Always "Task" for Task entities.',
    enum: ['Task'],
  })
  entityType: 'Task';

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

  @ApiPropertyOptional({ description: 'Why this operation is performed.' })
  purpose?: string;

  @ApiProperty({
    description:
      'ID of the entity this operation belongs to. Membership does not confer authority.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  ownerId: string;

  @ApiProperty({
    description: 'Human-readable name of the task.',
    minLength: 1,
  })
  name: string;

  @ApiProperty({ description: 'Work the task requires.', minLength: 1 })
  description: string;

  @ApiProperty({
    description: 'Result the task is intended to achieve.',
    minLength: 1,
  })
  intendedOutcome: string;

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
