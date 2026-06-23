import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  constructor() {}

  profile() {
    return { id: 25, username: 'abo al magd', age: 25 };
  }
}
