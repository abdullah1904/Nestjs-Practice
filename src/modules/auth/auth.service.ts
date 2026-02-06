import { Injectable, Body } from '@nestjs/common';
import { RegisterUserDto } from './dtos/register-user.dto';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}
  async registerUser(registerUserDto: RegisterUserDto) {
    const hashedPassword: string = await bcrypt.hash(
      registerUserDto.password,
      10,
    );
    const user = await this.usersService.createUser({
      ...registerUserDto,
      password: hashedPassword,
    });

    const payload = { sub: user._id, email: user.email, role: user.role };

    const accessToken = this.jwtService.sign(payload);

    return {
      message: 'User registered successfully',
      user,
      accessToken,
    };
  }

  async getProfile(userId: string) {
    return this.usersService.getUserById(userId);
  }
}
