import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { ITask } from './taks.model';

@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService:TasksService){};
    
    @Get()
    public findAll():ITask[]{
        return this.tasksService.findAll();
    }
    
    @Get('/:id')
     public findOne(@Param('id') id: string): ITask | undefined {
        const task =  this.tasksService.findOne(id);
        if(task){
            return task;
        }
        throw new NotFoundException;
     }

}
