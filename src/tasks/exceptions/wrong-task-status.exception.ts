
export class WrongTaskStatusException extends Error{
    constructor(){
        super('Wrong status transition');
        this.name = "WrongTaskStatusException";
    }
}