import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class InvariantResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this invariant.',
    pattern: '^Invariant/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this invariant.',
        pattern: '^Invariant/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "Invariant" for Invariant entities.',
    enum: ['Invariant'],
  })
  entityType: 'Invariant';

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

  @ApiPropertyOptional({ description: 'Human-readable name of the invariant.' })
  name?: string;

  @ApiPropertyOptional({
    description: 'The actual principle that must always be upheld.',
  })
  statement?: string;

  @ApiPropertyOptional({
    description: 'Detailed explanation of the principle and its meaning.',
  })
  description?: string;

  @ApiPropertyOptional({
    description: 'Why the invariant exists and what it protects.',
  })
  rationale?: string;

  [key: string]: unknown;
}
