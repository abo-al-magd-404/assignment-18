import { UserService } from './user.service';
import { Controller, Get } from '@nestjs/common';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  profile() {
    const user = this.userService.profile();
    return { message: 'Done', data: { user } };
  }
}
