import { ApiPropertyOptional } from '@nestjs/swagger';
import { NestedChangeDto } from '../../change/dto/nested-change.dto.js';

export class NestedFunctionExecutionDto {
  @ApiPropertyOptional({
    description:
      'Existing entity ID, or omit/use null or an empty string to create a new entity. An ID-only object links an existing entity; other supplied fields are merged or created.',
    nullable: true,
  })
  id?: string | null;

  @ApiPropertyOptional({
    description:
      'Entity type discriminator. Always "FunctionExecution" for FunctionExecution entities.',
    enum: ['FunctionExecution'],
  })
  entityType?: 'FunctionExecution';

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

  @ApiPropertyOptional({
    description: 'ID of the function being executed.',
    pattern: '^Function/[^/\\s]+$',
  })
  functionId?: string;

  @ApiPropertyOptional({
    description: 'Current status of this execution.',
    enum: ['pending', 'in-progress', 'completed', 'failed'],
  })
  status?: 'pending' | 'in-progress' | 'completed' | 'failed';

  @ApiPropertyOptional({
    description:
      'Human-readable account of what happened during this execution.',
  })
  report?: string;

  @ApiPropertyOptional({
    description: 'Change proposed by this execution.',
    type: () => NestedChangeDto,
  })
  change?: NestedChangeDto;

  @ApiPropertyOptional({
    description: 'When the function began running.',
    format: 'date-time',
  })
  startedAt?: string;

  @ApiPropertyOptional({
    description: 'When the function completed or failed.',
    format: 'date-time',
  })
  endedAt?: string;

  [key: string]: unknown;
}
