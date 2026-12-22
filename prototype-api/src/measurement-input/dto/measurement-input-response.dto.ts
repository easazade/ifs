import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MeasurementCollectionResponseDto } from '../../measurement-collection/dto/measurement-collection-response.dto.js';

export class MeasurementInputResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this measurement input.',
    pattern: '^MeasurementInput/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this measurement input.',
        pattern: '^MeasurementInput/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "MeasurementInput" for MeasurementInput entities.',
    enum: ['MeasurementInput'],
  })
  entityType: 'MeasurementInput';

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
    description: 'Identifier of the parent MeasurementMethod.',
    pattern: '^MeasurementMethod/[^/\\s]+$',
  })
  measurementMethodId: string;

  @ApiProperty({ description: 'Name of the measurement input.' })
  name: string;

  @ApiPropertyOptional({ description: 'Information this input provides.' })
  description?: string;

  @ApiPropertyOptional({
    description:
      'ID of the entity supplying this input, in EntityType/ID form.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  sourceId?: string;

  @ApiProperty({
    description: 'Procedure for collecting this input.',
    type: () => MeasurementCollectionResponseDto,
  })
  collection: MeasurementCollectionResponseDto | { id: string };

  [key: string]: unknown;
}
