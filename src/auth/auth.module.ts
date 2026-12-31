import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';

@Module({
  imports: [UsersModule], // export -> import 
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}