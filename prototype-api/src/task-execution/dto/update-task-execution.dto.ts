import { PartialType } from '@nestjs/swagger';
import { CreateTaskExecutionDto } from './create-task-execution.dto.js';

export class UpdateTaskExecutionDto extends PartialType(
  CreateTaskExecutionDto,
) {}
