import { PartialType } from "nestjs-mapped-types";
import { CreateTaskDto } from "./create-taks.dto";

export class UpdateTaskDto extends PartialType(CreateTaskDto){}