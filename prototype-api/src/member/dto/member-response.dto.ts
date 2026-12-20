import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PermissionResponseDto } from '../../permission/dto/permission-response.dto.js';
import { RoleResponseDto } from '../../role/dto/role-response.dto.js';

export class MemberResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this member.',
    pattern: '^Member/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this member.',
        pattern: '^Member/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "Member" for Member entities.',
    enum: ['Member'],
  })
  entityType: 'Member';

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

  @ApiProperty({ description: 'Human-readable name of the member.' })
  name: string;

  @ApiProperty({
    description: 'IDs of roles held by this member.',
    uniqueItems: true,
    type: [String],
  })
  roleIds: Array<string>;

  @ApiPropertyOptional({
    description: 'Expanded entities referenced by roleIds.',
    readOnly: true,
    type: () => [RoleResponseDto],
  })
  roles?: Array<RoleResponseDto | { id: string }>;

  @ApiProperty({
    description: 'IDs of permissions granted to this member.',
    uniqueItems: true,
    type: [String],
  })
  permissionIds: Array<string>;

  @ApiPropertyOptional({
    description: 'Expanded entities referenced by permissionIds.',
    readOnly: true,
    type: () => [PermissionResponseDto],
  })
  permissions?: Array<PermissionResponseDto | { id: string }>;

  @ApiProperty({
    description: 'Whether this member is considered an owner of the system.',
  })
  isOwner: boolean;

  [key: string]: unknown;
}
