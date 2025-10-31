import { Injectable } from '@nestjs/common';
import { LoggerService } from './logger/logger.service';

@Injectable()
export class AppService {
   constructor(private readonly loggerServce: LoggerService ){};

  getHello(): string {
    return this.loggerServce.Log(`appservice:!`);
  }
}
