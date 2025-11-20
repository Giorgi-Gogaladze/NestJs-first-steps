import { IsEnum, IsNotEmpty, IsString, IsUUID, isUUID } from "class-validator";
import { TaskStatus } from "./taks.model";
import { UUID } from "crypto";

export class CreateTaskDto {
    @IsNotEmpty()
    @IsString()
    title: string;

    @IsNotEmpty()
    @IsString()
    description: string;

    @IsNotEmpty()
    @IsEnum(TaskStatus)
    status: TaskStatus;

    @IsNotEmpty()
    @IsUUID()
    userId: string;
}