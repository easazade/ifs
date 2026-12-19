import { PartialType } from '@nestjs/swagger';
import { CreateAssessmentResultDto } from './create-assessment-result.dto.js';

export class UpdateAssessmentResultDto extends PartialType(
  CreateAssessmentResultDto,
) {}
