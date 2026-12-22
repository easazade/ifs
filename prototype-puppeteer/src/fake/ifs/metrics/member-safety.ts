import type {
  CreateAssessmentDto,
  CreateAssessmentRuleDto,
  CreateMeasurementInputDto,
  CreateMetricDto,
  CreateRecurrenceDto,
  CreateWhenDto,
} from 'prototype-client';
import { schemaRoute } from '../../utils.js';

const createdAt = '2025-01-15T09:00:00.000Z';

function weeklyCollection(input: string): CreateWhenDto {
  return {
    id: `When/member-safety-${input}`,
    entityType: 'When',
    entityDocumentationUrl: `${schemaRoute}when.schema.json`,
    createdAt,
    updatedAt: createdAt,
    timezone: 'UTC',
    duration: 'PT0S',
  };
}

function weeklyRecurrence(input: string, startsAt: string): CreateRecurrenceDto {
  return {
    whenId: weeklyCollection(input).id,
    id: `Recurrence/member-safety-${input}`,
    entityType: 'Recurrence',
    entityDocumentationUrl: `${schemaRoute}recurrence.schema.json`,
    createdAt,
    startsAt,
    frequency: 'weekly',
    interval: 1,
  };
}

export const memberSafetyRecurrences = [
  weeklyRecurrence('cohort', '2025-01-16T00:00:00.000Z'),
  weeklyRecurrence('harmed', '2025-01-23T00:00:00.000Z'),
];

export const memberSafetyMetric: CreateMetricDto = {
  id: 'Metric/member-safety',
  entityType: 'Metric',
  entityDocumentationUrl: `${schemaRoute}metric.schema.json`,
  createdAt,
  name: 'Member Safety',
  description:
    'Share of members who experienced no physical harm from violence during seven simulated days, expressed as a ratio from 0 to 1.',
  measurementType: 'ratio',
  measurementMethod: {
    id: 'MeasurementMethod/member-safety-v1',
    entityType: 'MeasurementMethod',
    entityDocumentationUrl: `${schemaRoute}measurement-method.schema.json`,
    createdAt,
    name: 'Seven-day member safety (v1)',
    description: 'Use simulated events, not perceived safety. Include the period start and exclude the period end.',
    calculation: {
      id: 'MeasurementCalculation/member-safety-v1',
      entityType: 'MeasurementCalculation',
      entityDocumentationUrl: `${schemaRoute}measurement-calculation.schema.json`,
      createdAt,
      way: 'manual',
      instructions:
        'Do not produce a measurement for an empty cohort or incomplete event coverage. Otherwise divide the number of unharmed members by the cohort size.',
      formula: '(memberCount - harmedMemberCount) / memberCount',
    },
  },
};

export const memberSafetyInputs: CreateMeasurementInputDto[] = [
  {
    id: 'MeasurementInput/member-safety-cohort',
    measurementMethodId: 'MeasurementMethod/member-safety-v1',
    entityType: 'MeasurementInput',
    entityDocumentationUrl: `${schemaRoute}measurement-input.schema.json`,
    createdAt,
    name: 'memberCount',
    description:
      'Nonnegative integer: number of distinct members in the subject group at the start of the seven-day period.',
    collection: {
      id: 'MeasurementCollection/member-safety-cohort',
      entityType: 'MeasurementCollection',
      entityDocumentationUrl: `${schemaRoute}measurement-collection.schema.json`,
      createdAt,
      method:
        'Snapshot the distinct member IDs at the scheduled time and record their count. Retain the snapshot for this period even if members leave or die.',
      when: weeklyCollection('cohort'),
    },
  },
  {
    id: 'MeasurementInput/member-safety-harmed',
    measurementMethodId: 'MeasurementMethod/member-safety-v1',
    entityType: 'MeasurementInput',
    entityDocumentationUrl: `${schemaRoute}measurement-input.schema.json`,
    createdAt,
    name: 'harmedMemberCount',
    description:
      'Integer from 0 to memberCount: number of distinct members of the opening cohort injured or killed by violence during the period.',
    collection: {
      id: 'MeasurementCollection/member-safety-harmed',
      entityType: 'MeasurementCollection',
      entityDocumentationUrl: `${schemaRoute}measurement-collection.schema.json`,
      createdAt,
      method:
        'Review violent injuries and deaths in the seven days immediately preceding the scheduled time. Match affected IDs against the snapshot from seven days earlier and count each matching member once.',
      when: weeklyCollection('harmed'),
    },
  },
];

// Initial simulation target, not an IFS standard.
const safetyTarget = 0.95;
const ruleDefaults = {
  entityType: 'AssessmentRule',
  entityDocumentationUrl: `${schemaRoute}assessment-rule.schema.json`,
  createdAt,
  assessmentId: 'Assessment/member-safety',
  metricId: memberSafetyMetric.id,
  value: safetyTarget,
} as const;

export const memberSafetyAssessment: CreateAssessmentDto = {
  id: 'Assessment/member-safety',
  entityType: 'Assessment',
  entityDocumentationUrl: `${schemaRoute}assessment.schema.json`,
  createdAt,
  name: 'Member Safety Target',
  metricIds: [memberSafetyMetric.id],
  methodType: 'threshold',
  version: '1',
};

export const memberSafetyRules: CreateAssessmentRuleDto[] = [
  { ...ruleDefaults, id: 'AssessmentRule/member-safety-met', operator: '>=', result: 'target-met' },
  { ...ruleDefaults, id: 'AssessmentRule/member-safety-below', operator: '<', result: 'below-target' },
];
