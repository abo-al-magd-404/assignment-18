import { Module } from '@nestjs/common';
import { AuthenticationController } from './authentication.controller';
import { AuthenticationService } from './authentication.service';
import { userModel } from 'src/model';
import { UserRepository } from 'src/common/repository';

@Module({
  imports: [userModel],
  exports: [],
  controllers: [AuthenticationController],
  providers: [AuthenticationService, UserRepository],
})
export class AuthenticationModule {}
