import type { CreatePlaceDto } from 'prototype-client';
import { schemaRoute } from '../../utils.js';

export const hospital: CreatePlaceDto = {
  id: 'Place/razi-hospital-rasht',
  entityType: 'Place',
  entityDocumentationUrl: `${schemaRoute}place.schema.json`,
  createdAt: '2025-01-15T09:00:00.000Z',
  updatedAt: '2025-01-15T09:00:00.000Z',
  name: 'Razi Hospital, Rasht',
  coordinate: '37.2808,49.5832,5',
};
