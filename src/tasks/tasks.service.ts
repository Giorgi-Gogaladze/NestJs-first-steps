import { Injectable } from '@nestjs/common';
import { ITask, TaskStatus } from './taks.model';
import { CreateTaskDto } from './create-taks.dto';
import { randomUUID } from 'node:crypto';
import { UpdateTaskDto } from './update-task.dto';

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
    updateTask(task: ITask, updateTaskDto: UpdateTaskDto){
        Object.assign(task, updateTaskDto);
        return task
    }

    deleteTask(task: ITask): void{
        this.tasks = this.tasks.filter((filteredTask) => filteredTask.id !== task.id);
    }
}
