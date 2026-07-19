import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register')
  register(@Body() payload: { email: string; password: string }) {
    const { email, password } = payload;
    return this.authService.registerUser(email, password);
  }

  @Post('login')
  login(@Body() payload: { email: string; password: string }) {
    const { email, password } = payload;
    return this.authService.login(email, password);
  }
}
