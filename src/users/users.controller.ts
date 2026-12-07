import { Body, Controller, HttpStatus, Post, UseFilters } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { GrpcToHttpFilter } from '../common/grpc-to-http.filter';

@ApiTags('users')
@Controller('users')
@UseFilters(GrpcToHttpFilter)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Register a new customer' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Customer registered' })
  registerCustomer(@Body() dto: RegisterUserDto) {
    return this.usersService.registerCustomer(dto);
  }
}
