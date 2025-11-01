import { IsEnum, IsNotEmpty } from "class-validator";
import { TaskStatus } from "./taks.model";

export class UpdateTaskStatusDto {
@IsNotEmpty()
@IsEnum(TaskStatus)
status:TaskStatus;
}