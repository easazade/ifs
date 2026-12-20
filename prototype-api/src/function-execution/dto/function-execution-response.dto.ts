import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ChangeResponseDto } from '../../change/dto/change-response.dto.js';

export class FunctionExecutionResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this function execution.',
    pattern: '^FunctionExecution/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this function execution.',
        pattern: '^FunctionExecution/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "FunctionExecution" for FunctionExecution entities.',
    enum: ['FunctionExecution'],
  })
  entityType: 'FunctionExecution';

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
    description: 'ID of the function being executed.',
    pattern: '^Function/[^/\\s]+$',
  })
  functionId: string;

  @ApiProperty({
    description: 'Current status of this execution.',
    enum: ['pending', 'in-progress', 'completed', 'failed'],
  })
  status: 'pending' | 'in-progress' | 'completed' | 'failed';

  @ApiPropertyOptional({
    description:
      'Human-readable account of what happened during this execution.',
  })
  report?: string;

  @ApiPropertyOptional({
    description: 'Change proposed by this execution.',
    type: () => ChangeResponseDto,
  })
  change?: ChangeResponseDto | { id: string };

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
