import { PartialType } from '@nestjs/swagger';
import { CreateFunctionExecutionDto } from './create-function-execution.dto.js';

export class UpdateFunctionExecutionDto extends PartialType(
  CreateFunctionExecutionDto,
) {}
