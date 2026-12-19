import { PartialType } from '@nestjs/swagger';
import { CreateAssessmentRuleDto } from './create-assessment-rule.dto.js';

export class UpdateAssessmentRuleDto extends PartialType(
  CreateAssessmentRuleDto,
) {}
