import { OnModuleInit } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import { UserDocument } from './user.schema';
export declare class AuthService implements OnModuleInit {
    private userModel;
    private jwtService;
    constructor(userModel: Model<UserDocument>, jwtService: JwtService);
    onModuleInit(): Promise<void>;
    validateUser(email: string, password: string): Promise<UserDocument | null>;
    login(email: string, password: string): Promise<{
        access_token: string;
        user: {
            email: string;
            role: string;
        };
    }>;
    changePassword(userId: string, oldPassword: string, newPassword: string): Promise<{
        message: string;
    }>;
}
