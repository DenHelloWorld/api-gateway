import { Body, Controller, HttpStatus, Post, UseFilters } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { RegisterCustomerResult } from './users-response.model';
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
  public registerCustomer(@Body() dto: RegisterUserDto): Promise<RegisterCustomerResult> {
    return this.usersService.registerCustomer(dto);
  }
}
