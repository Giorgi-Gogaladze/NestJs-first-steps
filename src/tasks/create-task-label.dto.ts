import { IsNotEmpty, IsString, MaxLength, maxLength } from "class-validator";

export class CreateTaskLabelDto 
{
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    name: string;
}