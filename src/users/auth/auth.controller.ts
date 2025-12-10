import { Body, ClassSerializerInterceptor, Controller, Get, NotFoundException, Post, Request, SerializeOptions, UseInterceptors } from '@nestjs/common';
import CreateUserDto from '../create-user.dto';
import { User } from '../users.entity';
import { AuthService } from './auth.service';
import { LoginDto } from './login.dto';
import { LoginResponse } from '../login.response';
import type { AuthRequest } from '../auth.request';
import { UserService } from '../user/user.service';
import { use } from 'passport';

@Controller('auth')
@UseInterceptors(ClassSerializerInterceptor)
@SerializeOptions({strategy: 'excludeAll'})
export class AuthController {
    constructor(
        private readonly userService: UserService,
        private readonly authService: AuthService){}

    @Post('register')
    async register(@Body() createUserDto: CreateUserDto): Promise<User>{
        return await this.authService.register(createUserDto);
    }

    @Post('login')
    async login(@Body() loginDto: LoginDto): Promise<LoginResponse>{
        const accessToken =  await this.authService.login(
            loginDto.email, 
            loginDto.password);
        return new LoginResponse({accessToken});
    }

    @Get('/profile')
    async profile(@Request() request: AuthRequest): Promise<User>{
        const user = await this.userService.findOne(request.user.sub);
        if(user){
            return user;
        }
        throw new NotFoundException('user not found');
    } 
}
