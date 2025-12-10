import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Task } from "../tasks/task.entity";
import { Expose } from "class-transformer";

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    @Expose()
    id: string;

    @Column()
    @Expose()
    name: string;

    @Expose()
    @Column()
    email: string;

    @Column()
    password: string;

    @Expose()
    @CreateDateColumn()
    createdAt: Date;

    @Expose()
    @UpdateDateColumn()
    updatedAt: Date;

    @OneToMany(() => Task,(tasks) => tasks.user)
    @Expose()
    tasks: Task[];
}