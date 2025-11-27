import { Injectable } from '@nestjs/common';
import { TaskStatus } from './taks.model';
import { CreateTaskDto } from './create-taks.dto';
import { UpdateTaskDto } from './update-task.dto';
import { WrongTaskStatusException } from './exceptions/wrong-task-status.exception';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { Repository } from 'typeorm';
import { CreateTaskLabelDto } from './create-task-label.dto';
import { TaskLabel } from './task-label.entity';

@Injectable()
export class TasksService {

    constructor(
        @InjectRepository(Task)
        private readonly tasksRepository: Repository<Task>,

        @InjectRepository(TaskLabel)
        private readonly labelsRepository: Repository<TaskLabel>
    ){}

    public async findAll(): Promise<Task[]>{
        return this.tasksRepository.find({
            relations: ['labels']
        });
    }

    public async findOne(id: string): Promise<Task | null>{
        return this.tasksRepository.findOne(
            {
                where: { id },
                relations: ['labels']
        });
    }

    public async createTask(createTaskDto: CreateTaskDto): Promise<Task>  {
        if(createTaskDto.labels){
            createTaskDto.labels = this.getUniqueLabels(createTaskDto.labels)
        }
        return this.tasksRepository.save(createTaskDto);
    }

    public async updateTask(
        task: Task, 
        updateTaskDto: UpdateTaskDto
    ): Promise<Task> {

        if (
            updateTaskDto.status && 
            !this.isValidStatusTransition(task.status, updateTaskDto.status)
        ) {
            throw new WrongTaskStatusException();
        }

         if(updateTaskDto.labels){
            updateTaskDto.labels = this.getUniqueLabels(updateTaskDto.labels)
        }

        Object.assign(task, updateTaskDto);
        return await this.tasksRepository.save(task)
    }


    public async addLabels(task: Task, labelDtos: CreateTaskLabelDto[]): Promise<Task | null>{
        const names = new Set(task.labels.map((label) => (label.name)))
       const labels = this.getUniqueLabels(labelDtos).filter((dto) => !names.has(dto.name)).map((label) => this.labelsRepository.create({
            name: label.name,
            task: task,      
        }))
       if(labelDtos.length){
        await this.labelsRepository.save(labels);
        return  this.findOne(task.id)
       }
       return task;
    }

    
    public async deleteTask(task: Task): Promise<void> {
        await this.tasksRepository.remove(task)
    }


    private isValidStatusTransition(
        currentStatus: TaskStatus,
        newStatus: TaskStatus,
    ): boolean {
        const statusOrder = [
            TaskStatus.OPEN,
            TaskStatus.IN_PROGRESS,
            TaskStatus.DONE,
        ]
        return statusOrder.indexOf(currentStatus) <= statusOrder.indexOf(newStatus)
    }

    private getUniqueLabels (labelDtos: CreateTaskLabelDto[]): CreateTaskLabelDto[] {
        const uniqieNames = [...new Set(labelDtos.map((label) => label.name))];
        return uniqieNames.map((name) => ({name}));
    }

    public async deleteTaskLabels(taskId: string): Promise<void>{
        await this.labelsRepository.delete({taskId})
    }

}
