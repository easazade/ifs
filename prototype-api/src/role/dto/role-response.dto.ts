import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PermissionResponseDto } from '../../permission/dto/permission-response.dto.js';
import { ScopeResponseDto } from '../../scope/dto/scope-response.dto.js';

export class RoleResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this role.',
    pattern: '^Role/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this role.',
        pattern: '^Role/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description: 'Entity type discriminator. Always "Role" for Role entities.',
    enum: ['Role'],
  })
  entityType: 'Role';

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

  @ApiProperty({ description: 'Human-readable name of the role.' })
  name: string;

  @ApiPropertyOptional({
    description:
      'Optional human-readable explanation of what this role is for.',
  })
  description?: string;

  @ApiProperty({
    description: 'Identifier of the member acting through this role.',
    pattern: '^Member/[^/\\s]+$',
  })
  memberId: string;

  @ApiProperty({
    description: 'Identifier of the scope where this role has authority.',
    pattern: '^Scope/[^/\\s]+$',
  })
  scopeId: string;

  @ApiProperty({
    description: 'Scope entity describing where this role applies.',
    type: () => ScopeResponseDto,
  })
  scope: ScopeResponseDto | { id: string };

  @ApiProperty({
    description: 'IDs of permissions bundled into this role.',
    uniqueItems: true,
    type: [String],
  })
  permissionIds: Array<string>;

  @ApiPropertyOptional({
    description: 'Permission entities bundled into this role.',
    readOnly: true,
    type: () => [PermissionResponseDto],
  })
  permissions?: Array<PermissionResponseDto | { id: string }>;

  @ApiProperty({
    description: 'Lifecycle state of the role.',
    enum: [
      'drafted',
      'under-review',
      'active',
      'suspended',
      'revoked',
      'expired',
    ],
  })
  state:
    'drafted' | 'under-review' | 'active' | 'suspended' | 'revoked' | 'expired';

  @ApiPropertyOptional({
    description: 'Optional timestamp after which this role no longer applies.',
    format: 'date-time',
  })
  expiresAt?: string;

  [key: string]: unknown;
}
