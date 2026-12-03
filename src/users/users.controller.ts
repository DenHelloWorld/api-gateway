import { Body, Controller, Post, UseFilters } from '@nestjs/common';
import { UsersService } from './users.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { GrpcToHttpFilter } from '../common/grpc-to-http.filter';

@Controller('users')
@UseFilters(GrpcToHttpFilter)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  registerCustomer(@Body() dto: RegisterUserDto) {
    return this.usersService.registerCustomer(dto);
  }
}
