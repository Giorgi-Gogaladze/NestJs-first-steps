import { Injectable } from '@nestjs/common';
import { ITask, TaskStatus } from './taks.model';
import { CreateTaskDto } from './create-taks.dto';
import { randomUUID } from 'node:crypto';

@Injectable()
export class TasksService {
    private tasks:ITask[] = [];

    findAll():ITask[]{
        return this.tasks;
    }

    findOne(id:string): ITask | undefined{
        return this.tasks.find(task => task.id === id);
    }

    create(createTaskDto: CreateTaskDto): ITask  {
        const newTask: ITask = {
            id: randomUUID(),
            ...createTaskDto,
        }
        this.tasks.push(newTask);
        return newTask;
    }

    deleteTask(id: string): void{
        this.tasks = this.tasks.filter((task) => task.id !== id);
    }
}
