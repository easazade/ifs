import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AssessmentResponseDto {
  @ApiProperty({
    description: 'Globally unique identifier for this assessment.',
    pattern: '^Assessment/[^/\\s]+$',
    allOf: [
      {
        type: 'string',
        description: 'Globally unique entity identifier in EntityType/ID form.',
        pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
      },
      {
        type: 'string',
        description: 'Globally unique identifier for this assessment.',
        pattern: '^Assessment/[^/\\s]+$',
      },
    ],
  })
  id: string;

  @ApiProperty({
    description:
      'Entity type discriminator. Always "Assessment" for Assessment entities.',
    enum: ['Assessment'],
  })
  entityType: 'Assessment';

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

  @ApiPropertyOptional({
    description: 'IDs of parameters',
    uniqueItems: true,
    type: [String],
  })
  parameterIds?: Array<string>;

  @ApiPropertyOptional({
    description: 'Expanded entities referenced by parameterIds.',
    readOnly: true,
    type: 'array',
    items: {
      type: 'object',
      description:
        'Abstract base schema for IFS entities. Concrete schemas define their own entityType and ID prefix.',
      required: ['id', 'entityType', 'entityDocumentationUrl', 'createdAt'],
      additionalProperties: true,
      properties: {
        id: {
          type: 'string',
          description:
            'Globally unique entity identifier in EntityType/ID form.',
          pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
        },
        entityType: {
          type: 'string',
          description:
            'Entity type discriminator, fixed by the concrete entity schema.',
        },
        basedOn: {
          type: 'string',
          description: 'Id of the object this object is derived from.',
          pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
        },
        entityDocumentationUrl: {
          type: 'string',
          description: 'URL for documentation about this entity type.',
          format: 'uri',
        },
        documentationUrl: {
          type: 'string',
          description: 'URL for documentation about this object instance',
          format: 'uri',
        },
        createdAt: {
          type: 'string',
          description: 'Timestamp when this entity record was created.',
          format: 'date-time',
        },
        updatedAt: {
          type: 'string',
          description: 'Timestamp when this entity record was last updated.',
          format: 'date-time',
        },
        labelCodes: {
          type: 'array',
          description: 'Label codes associated with this entity.',
          items: { type: 'string' },
        },
      },
    },
  })
  parameters?: Array<{
    id: string;
    entityType: string;
    basedOn?: string;
    entityDocumentationUrl: string;
    documentationUrl?: string;
    createdAt: string;
    updatedAt?: string;
    labelCodes?: Array<string>;
    [key: string]: unknown;
  }>;

  @ApiProperty({
    description: 'ID of the entity assessed.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  subjectId: string;

  @ApiProperty({ description: 'Outcome assigned by the assessment.' })
  status: string;

  @ApiPropertyOptional({
    description: 'Numeric score produced by the assessment, if applicable.',
  })
  value?: number;

  @ApiPropertyOptional({ description: 'Reason for the assessment outcome.' })
  explanation?: string;

  @ApiPropertyOptional({
    description: 'ID of the entity that performed the assessment.',
    pattern: '^[A-Z][A-Za-z0-9]*/[^/\\s]+$',
  })
  assessedById?: string;

  @ApiProperty({
    description: 'When the assessment was performed.',
    format: 'date-time',
  })
  assessedAt: string;

  [key: string]: unknown;
}
