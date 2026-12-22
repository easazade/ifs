import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RecurrenceResponseDto } from '../../recurrence/dto/recurrence-response.dto.js';

export class OccurrenceResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this occurrence.',
    pattern: '^Occurrence/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this occurrence.',
        pattern: '^Occurrence/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "Occurrence" for Occurrence entities.',
    enum: ['Occurrence'],
  })
  entityType: 'Occurrence';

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
    description: 'Identifier of the parent When.',
    pattern: '^When/[^/\\s]+$',
  })
  whenId: string;

  @ApiProperty({
    description: 'UTC timestamp when the occurrence is scheduled to start.',
    format: 'date-time',
    pattern: 'Z$',
  })
  scheduledAt: string;

  @ApiPropertyOptional({
    description: 'UTC timestamp when the occurrence actually started.',
    format: 'date-time',
    pattern: 'Z$',
  })
  startedAt?: string;

  @ApiPropertyOptional({
    description: 'UTC timestamp when the occurrence actually finished.',
    format: 'date-time',
    pattern: 'Z$',
  })
  finishedAt?: string;

  @ApiPropertyOptional({
    description: 'Repeating schedule that generated this occurrence, if any.',
    type: () => RecurrenceResponseDto,
  })
  recurrence?: RecurrenceResponseDto | { id: string };

  @ApiPropertyOptional({
    description:
      'Nonnegative ISO 8601 event duration. If omitted, the occurrence inherits Recurrence.duration when defined, otherwise When.duration.',
    pattern:
      '^P(?!.*[.,][0-9]+[YMWDHS].*[0-9])(?=[0-9]|T[0-9])(?:[0-9]+(?:[.,][0-9]+)?W|(?:[0-9]+(?:[.,][0-9]+)?Y)?(?:[0-9]+(?:[.,][0-9]+)?M)?(?:[0-9]+(?:[.,][0-9]+)?D)?(?:T(?=[0-9])(?:[0-9]+(?:[.,][0-9]+)?H)?(?:[0-9]+(?:[.,][0-9]+)?M)?(?:[0-9]+(?:[.,][0-9]+)?S)?)?)$',
  })
  duration?: string;

  [key: string]: unknown;
}
