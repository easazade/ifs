import { PartialType } from '@nestjs/swagger';
import { CreateAssessmentWeightDto } from './create-assessment-weight.dto.js';

export class UpdateAssessmentWeightDto extends PartialType(
  CreateAssessmentWeightDto,
) {}
