import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ChangeItemResponseDto } from '../../change-item/dto/change-item-response.dto.js';
import { CommentResponseDto } from '../../comment/dto/comment-response.dto.js';
import { DecisionResponseDto } from '../../decision/dto/decision-response.dto.js';
import { MemberResponseDto } from '../../member/dto/member-response.dto.js';
import { ReviewCommentResponseDto } from '../../review-comment/dto/review-comment-response.dto.js';

export class ChangeResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this change.',
    pattern: '^Change/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this change.',
        pattern: '^Change/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "Change" for Change entities.',
    enum: ['Change'],
  })
  entityType: 'Change';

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

  @ApiProperty({
    description: 'Human-readable title summarizing the proposed change.',
  })
  title: string;

  @ApiProperty({
    description:
      'Detailed explanation of what this change proposes and why it is needed.',
  })
  description: string;

  @ApiPropertyOptional({
    description:
      'Short explanation of what this change proposes and why it is needed.',
  })
  summary?: string;

  @ApiProperty({
    description: 'explanation of why this change is being proposed.',
  })
  reason: string;

  @ApiProperty({
    description: 'IDs of the change items describing the proposed operations.',
    uniqueItems: true,
    type: [String],
  })
  changeItemIds: Array<string>;

  @ApiPropertyOptional({
    description:
      'ChangeItem entities describing each proposed object-level operation in this change.',
    readOnly: true,
    type: () => [ChangeItemResponseDto],
  })
  changeItems?: Array<ChangeItemResponseDto | { id: string }>;

  @ApiPropertyOptional({
    description: 'Current decision about this change',
    type: () => DecisionResponseDto,
  })
  decision?: DecisionResponseDto | { id: string };

  @ApiPropertyOptional({
    description: 'IDs of comments on this change.',
    uniqueItems: true,
    type: [String],
  })
  commentIds?: Array<string>;

  @ApiPropertyOptional({
    description: 'Expanded entities referenced by commentIds.',
    readOnly: true,
    type: () => [CommentResponseDto],
  })
  comments?: Array<CommentResponseDto | { id: string }>;

  @ApiPropertyOptional({
    description:
      'URL where the full comment thread for this change can be fetched or viewed.',
    format: 'uri',
  })
  commentsUrl?: string;

  @ApiPropertyOptional({
    description: 'IDs of review comments on this change.',
    uniqueItems: true,
    type: [String],
  })
  reviewCommentIds?: Array<string>;

  @ApiPropertyOptional({
    description:
      'ReviewComment entities tied to changed objects, fields, records, or diff entries.',
    readOnly: true,
    type: () => [ReviewCommentResponseDto],
  })
  reviewComments?: Array<ReviewCommentResponseDto | { id: string }>;

  @ApiProperty({
    description: 'IDs of the members who authored this change.',
    uniqueItems: true,
    type: [String],
  })
  authorIds: Array<string>;

  @ApiPropertyOptional({
    description: 'Member entities that authored or co-authored this change.',
    readOnly: true,
    type: () => [MemberResponseDto],
  })
  authors?: Array<MemberResponseDto | { id: string }>;

  @ApiProperty({
    description:
      'Identifier of the primary member responsible for this change.',
    pattern: '^Member/[^/\\s]+$',
  })
  mainAuthorId: string;

  @ApiProperty({
    description: 'Primary member responsible for this change.',
    type: () => MemberResponseDto,
  })
  mainAuthor: MemberResponseDto | { id: string };

  @ApiPropertyOptional({
    description:
      'IDs of the members requested or assigned to review this change.',
    uniqueItems: true,
    type: [String],
  })
  reviewerIds?: Array<string>;

  @ApiPropertyOptional({
    description: 'Member entities requested or assigned to review this change.',
    readOnly: true,
    type: () => [MemberResponseDto],
  })
  reviewers?: Array<MemberResponseDto | { id: string }>;

  @ApiProperty({
    description: 'Lifecycle status of the change.',
    enum: ['drafted', 'closed', 'open', 'rejected', 'approved', 'merged'],
  })
  status: 'drafted' | 'closed' | 'open' | 'rejected' | 'approved' | 'merged';

  @ApiPropertyOptional({
    description:
      'URL showing a diff for all changed objects, similar to a GitHub pull request diff.',
    format: 'uri',
  })
  diffUrl?: string;

  @ApiProperty({
    description:
      'Human-friendly sequence number for this change inside the relevant system or scope.',
    minimum: 1,
  })
  number: number;

  @ApiPropertyOptional({
    description: 'Label assigned to this change.',
    type: [String],
  })
  labels?: Array<string>;

  @ApiProperty({
    description:
      'Whether this change has been merged into the target system state.',
    default: false,
  })
  merged: boolean;

  @ApiProperty({
    description:
      'Whether this change currently conflicts with another change or with the target system state.',
    default: false,
  })
  hasConflict: boolean;

  @ApiPropertyOptional({
    description: 'Any links related to this change.',
    type: [String],
  })
  links?: Array<string>;

  @ApiPropertyOptional({
    description: 'Optional timestamp when this change was merged.',
    format: 'date-time',
  })
  mergedAt?: string;

  @ApiPropertyOptional({
    description:
      'Optional timestamp when this change was closed without being merged.',
    format: 'date-time',
  })
  closedAt?: string;

  [key: string]: unknown;
}
