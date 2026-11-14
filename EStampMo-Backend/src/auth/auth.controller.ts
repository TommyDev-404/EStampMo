import {
  Body,
  Controller,
  Post,
  Query
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, OfficerLoginDto } from './dto/login.dto';
import { CreateStudentAccountDto } from './dto/create-student-account.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('student-login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('officer-login')
  loginOfficer(@Body() loginDto: OfficerLoginDto) {
    return this.authService.loginOfficer(loginDto);
  }

  @Post('create-student-account')
  createStudentAccount(@Body() dto: CreateStudentAccountDto) {
    return this.authService.createStudentAccount(dto);
  }
}