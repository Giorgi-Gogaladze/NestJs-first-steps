import { IsEnum, IsNotEmpty, IsString } from "class-validator";
import { TaskStatus } from "./taks.model";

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
}