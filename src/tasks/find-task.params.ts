import { IsEnum, IsOptional, IsString, Length, Min, MinLength } from "class-validator";
import { TaskStatus } from "./taks.model";

export class FindTaskParams{
    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;


    @IsOptional()
    @IsString()
    @MinLength(3)
    search?: string;
}