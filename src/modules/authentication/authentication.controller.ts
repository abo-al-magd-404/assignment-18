import { AuthenticationService } from './authentication.service';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { LoginDto, SignupDto } from './dto/authentication.dto';

@UsePipes(
  new ValidationPipe({
    stopAtFirstError: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }),
)
@Controller('auth')
export class AuthenticationController {
  constructor(private readonly AuthenticationService: AuthenticationService) {}

  @Post('signup')
  async signup(@Body() body: SignupDto) {
    console.log(body);
    const user = await this.AuthenticationService.signup(body);
    return { message: 'Done', data: { user } };
  }

  @Get('login')
  @HttpCode(HttpStatus.OK)
  login(
    @Body()
    body: LoginDto,
  ) {
    return 'Login Page';
    return body;
  }
}
