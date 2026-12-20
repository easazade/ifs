import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ChangeResponseDto } from '../../change/dto/change-response.dto.js';
import { GroupResponseDto } from '../../group/dto/group-response.dto.js';
import { IntelligenceResponseDto } from '../../intelligence/dto/intelligence-response.dto.js';
import { MemberResponseDto } from '../../member/dto/member-response.dto.js';
import { OrganizationResponseDto } from '../../organization/dto/organization-response.dto.js';
import { WhereResponseDto } from '../../where/dto/where-response.dto.js';

export class TaskExecutionResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this task execution.',
    pattern: '^TaskExecution/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this task execution.',
        pattern: '^TaskExecution/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "TaskExecution" for TaskExecution entities.',
    enum: ['TaskExecution'],
  })
  entityType: 'TaskExecution';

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
    description: 'ID of the task being performed.',
    pattern: '^Task/[^/\\s]+$',
  })
  taskId: string;

  @ApiProperty({
    description:
      'IDs of the members, intelligences, groups, or organizations performing the task.',
    minItems: 1,
    uniqueItems: true,
    type: [String],
  })
  performerIds: Array<string>;

  @ApiPropertyOptional({
    description: 'Expanded entities referenced by performerIds.',
    readOnly: true,
    type: 'array',
    items: {
      oneOf: [
        { $ref: '#/components/schemas/MemberResponseDto' },
        { $ref: '#/components/schemas/IntelligenceResponseDto' },
        { $ref: '#/components/schemas/GroupResponseDto' },
        { $ref: '#/components/schemas/OrganizationResponseDto' },
      ],
    },
  })
  performers?: Array<
    | MemberResponseDto
    | { id: string }
    | IntelligenceResponseDto
    | { id: string }
    | GroupResponseDto
    | { id: string }
    | OrganizationResponseDto
    | { id: string }
  >;

  @ApiProperty({
    description: 'Current status of this execution.',
    enum: ['pending', 'in-progress', 'completed', 'failed'],
  })
  status: 'pending' | 'in-progress' | 'completed' | 'failed';

  @ApiPropertyOptional({
    description: 'Human-readable account of the work and its outcome.',
  })
  report?: string;

  @ApiPropertyOptional({
    description: 'Change proposed by this execution.',
    type: () => ChangeResponseDto,
  })
  change?: ChangeResponseDto | { id: string };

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
    type: () => WhereResponseDto,
  })
  where?: WhereResponseDto | { id: string };

  [key: string]: unknown;
}
