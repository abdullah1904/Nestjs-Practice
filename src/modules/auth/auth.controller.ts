import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dtos/register-user.dto';
import { AuthGuard } from 'src/common/guards/jwt-guard';
import type { RequestWithUser } from 'src/types';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register')
  async register(@Body() registerUserDto: RegisterUserDto) {
    const createdUser = await this.authService.registerUser(registerUserDto);
    return createdUser;
  }
  // TODO: Add login endpoint
  @UseGuards(AuthGuard)
  @Get('profile')
  async getProfile(@Request() req: RequestWithUser) {
    const { sub: userId } = req.user as {
      sub: string;
      email: string;
      role: string;
    };
    const user = await this.authService.getProfile(userId);
    return {
      profile: user,
    };
  }
}
