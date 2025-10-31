import { TaskStatus } from "./taks.model";

export class CreateTaskDto {
    title: string;
    description: string;
    status: TaskStatus;
}