import { ApiPropertyOptional } from '@nestjs/swagger';
import { NestedWhenDto } from '../../when/dto/nested-when.dto.js';

export class NestedFunctionDto {
  @ApiPropertyOptional({
    description:
      'Existing entity ID, or omit/use null or an empty string to create a new entity. An ID-only object links an existing entity; other supplied fields are merged or created.',
    nullable: true,
  })
  id?: string | null;

  @ApiPropertyOptional({
    description:
      'Entity type discriminator. Always "Function" for Function entities.',
    enum: ['Function'],
  })
  entityType?: 'Function';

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
      'References the entity this operation is intended to act upon or address.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  targetId?: string;

  @ApiPropertyOptional({
    description: 'Human-readable name of the function.',
    minLength: 1,
  })
  name?: string;

  @ApiPropertyOptional({
    description: 'Computation performed by the function.',
    minLength: 1,
  })
  description?: string;

  @ApiPropertyOptional({
    description: 'Result the function is intended to achieve.',
    minLength: 1,
  })
  intendedOutcome?: string;

  @ApiPropertyOptional({
    description: 'Schedule for running the function.',
    type: () => NestedWhenDto,
  })
  when?: NestedWhenDto;

  @ApiPropertyOptional({
    description:
      "ID of the member who most recently modified the function's code.",
    pattern: '^Member/[^/\\s]+$',
  })
  developerMemberId?: string;

  @ApiPropertyOptional({
    description: 'URL of the implementation for this version of the function.',
    format: 'uri',
  })
  implementationUrl?: string;

  @ApiPropertyOptional({
    description: 'Version of this function definition.',
    minLength: 1,
  })
  version?: string;

  @ApiPropertyOptional({
    description:
      'Whether this version always produces the same results when it reads the same system data.',
  })
  deterministic?: boolean;

  [key: string]: unknown;
}
