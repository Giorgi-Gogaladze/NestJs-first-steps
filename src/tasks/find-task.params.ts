import { IsEnum, IsOptional } from "class-validator";
import { TaskStatus } from "./taks.model";

export class FindTaskParams{
    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;
}