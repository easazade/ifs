import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ScopeResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this scope.',
    pattern: '^Scope/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this scope.',
        pattern: '^Scope/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "Scope" for Scope entities.',
    enum: ['Scope'],
  })
  entityType: 'Scope';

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

  @ApiProperty({
    description: 'Timestamp when this entity record was last updated.',
    format: 'date-time',
  })
  updatedAt: string;

  @ApiPropertyOptional({
    description: 'Label codes associated with this entity.',
    type: [String],
  })
  labelCodes?: Array<string>;

  @ApiProperty({ description: 'Human-readable name of the scope.' })
  name: string;

  @ApiPropertyOptional({
    description:
      'Optional human-readable explanation of what this scope includes and excludes.',
  })
  description?: string;

  @ApiPropertyOptional({
    description:
      'Location identifiers or names included in this scope. Kept as strings for now.',
    type: [String],
  })
  locations?: Array<string>;

  @ApiPropertyOptional({
    description:
      'Group identifiers or names included in this scope. Kept as strings for now.',
    type: [String],
  })
  groups?: Array<string>;

  @ApiPropertyOptional({
    description:
      'Object identifiers or names included in this scope. Kept as strings for now.',
    type: [String],
  })
  objects?: Array<string>;

  @ApiPropertyOptional({
    description:
      'Entity identifiers or names included in this scope. Kept as strings for now.',
    type: [String],
  })
  entities?: Array<string>;

  @ApiPropertyOptional({
    description:
      'Identifier of a broader parent scope, when this scope is nested inside another scope.',
    pattern: '^Scope/[^/\\s]+$',
  })
  parentScopeId?: string;

  @ApiPropertyOptional({
    description:
      'Identifiers of narrower child scopes contained by this scope.',
    uniqueItems: true,
    type: [String],
  })
  childScopeIds?: Array<string>;

  @ApiPropertyOptional({
    description: 'Expanded entities referenced by childScopeIds.',
    readOnly: true,
    type: () => [ScopeResponseDto],
  })
  childScopes?: Array<ScopeResponseDto | { id: string }>;

  @ApiPropertyOptional({
    description:
      'Embedded scope-local rules for inclusion, exclusion, inheritance, or conflict resolution. This is not a referenced entity because boundary logic may be implementation-specific.',
    type: 'object',
    additionalProperties: true,
  })
  boundaryRules?: Record<string, unknown>;

  [key: string]: unknown;
}
