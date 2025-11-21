import { Injectable } from '@nestjs/common';
import { TaskStatus } from './taks.model';
import { CreateTaskDto } from './create-taks.dto';
import { UpdateTaskDto } from './update-task.dto';
import { WrongTaskStatusException } from './exceptions/wrong-task-status.exception';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TasksService {

    constructor(
        @InjectRepository(Task)
        private readonly tasksRepository: Repository<Task>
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

        Object.assign(task, updateTaskDto);
        return await this.tasksRepository.save(task)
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

    public async deleteTask(task: Task): Promise<void> {
        await this.tasksRepository.delete(task)
    }
}
