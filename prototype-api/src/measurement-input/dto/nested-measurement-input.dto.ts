import { ApiPropertyOptional } from '@nestjs/swagger';
import { NestedMeasurementCollectionDto } from '../../measurement-collection/dto/nested-measurement-collection.dto.js';

export class NestedMeasurementInputDto {
  @ApiPropertyOptional({
    description:
      'Existing entity ID, or omit/use null or an empty string to create a new entity. An ID-only object links an existing entity; other supplied fields are merged or created.',
    nullable: true,
  })
  id?: string | null;

  @ApiPropertyOptional({
    description:
      'Entity type discriminator. Always "MeasurementInput" for MeasurementInput entities.',
    enum: ['MeasurementInput'],
  })
  entityType?: 'MeasurementInput';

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
    description: 'Identifier of the parent MeasurementMethod.',
    pattern: '^MeasurementMethod/[^/\\s]+$',
  })
  measurementMethodId?: string;

  @ApiPropertyOptional({ description: 'Name of the measurement input.' })
  name?: string;

  @ApiPropertyOptional({ description: 'Information this input provides.' })
  description?: string;

  @ApiPropertyOptional({
    description:
      'ID of the entity supplying this input, in EntityType/ID form.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  sourceId?: string;

  @ApiPropertyOptional({
    description: 'Procedure for collecting this input.',
    type: () => NestedMeasurementCollectionDto,
  })
  collection?: NestedMeasurementCollectionDto;

  [key: string]: unknown;
}
