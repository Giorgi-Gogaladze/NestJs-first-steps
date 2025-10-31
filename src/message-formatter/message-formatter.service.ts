import { Injectable } from '@nestjs/common';

export class MessageFormatterService {
    format(message: string): string{
        const timeStamp = new Date().toISOString().split('T').join(' ').slice(0,19);
        return `${message} [${timeStamp}] Hello World!`
    }
}
