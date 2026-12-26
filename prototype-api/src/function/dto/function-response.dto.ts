import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { WhenResponseDto } from '../../when/dto/when-response.dto.js';

export class FunctionResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this function.',
    pattern: '^Function/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this function.',
        pattern: '^Function/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "Function" for Function entities.',
    enum: ['Function'],
  })
  entityType: 'Function';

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
      'References the entity this operation is intended to act upon or address.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  targetId: string;

  @ApiProperty({
    description: 'Human-readable name of the function.',
    minLength: 1,
  })
  name: string;

  @ApiProperty({
    description: 'Computation performed by the function.',
    minLength: 1,
  })
  description: string;

  @ApiProperty({
    description: 'Result the function is intended to achieve.',
    minLength: 1,
  })
  intendedOutcome: string;

  @ApiPropertyOptional({
    description: 'Schedule for running the function.',
    type: () => WhenResponseDto,
  })
  when?: WhenResponseDto | { id: string };

  @ApiProperty({
    description:
      "ID of the member who most recently modified the function's code.",
    pattern: '^Member/[^/\\s]+$',
  })
  developerMemberId: string;

  @ApiPropertyOptional({
    description: 'URL of the implementation for this version of the function.',
    format: 'uri',
  })
  implementationUrl?: string;

  @ApiProperty({
    description: 'Version of this function definition.',
    minLength: 1,
  })
  version: string;

  @ApiProperty({
    description:
      'Whether this version always produces the same results when it reads the same system data.',
  })
  deterministic: boolean;

  [key: string]: unknown;
}
