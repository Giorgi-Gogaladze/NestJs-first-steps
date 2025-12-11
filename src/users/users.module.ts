import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./users.entity";
import { JwtModule } from "@nestjs/jwt";
import { TypedConfigService } from "../config/typed-config.service";
import { AuthConfig } from "../config/auth.config";
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { PasswordService } from './password/password.service';
import { UserService } from './user/user.service';
import { AuthService } from './auth/auth.service';
import { AuthController } from './auth/auth.controller';
import { AuthGuard } from "./auth.guard";

@Module({
    imports: [
        TypeOrmModule.forFeature([User]),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config: TypedConfigService) => ({
                secret: config.get<AuthConfig>('auth')?.jwt.secret ,
                signOptions: {
                    expiresIn: config.get<AuthConfig>('auth')?.jwt.expiresIn as any,
                },
            }),
        }),
    ],
    providers: [PasswordService, UserService, AuthService, AuthGuard, {
        provide: 'AP_GUARD',
        useClass: AuthGuard,
    }],
    controllers: [AuthController],
})

export class UsersModule {}