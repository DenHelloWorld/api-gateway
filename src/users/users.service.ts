import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { RegisterUserDto } from './dto/register-user.dto';
import { UserServiceGrpcClient } from './users-grpc-client.interface';
import { fromTimestamp } from '../common/timestamp.util';
import { RegisterCustomerResult } from './users-response.model';

export const USER_SERVICE_NAME = 'UserService';

@Injectable()
export class UsersService implements OnModuleInit {
  private userServiceClient: UserServiceGrpcClient;

  @Inject(USER_SERVICE_NAME)
  private readonly client: ClientGrpc;

  public onModuleInit(): void {
    this.userServiceClient = this.client.getService<UserServiceGrpcClient>(USER_SERVICE_NAME);
  }

  public async registerCustomer(dto: RegisterUserDto): Promise<RegisterCustomerResult> {
    const response = await firstValueFrom(this.userServiceClient.registerCustomer(dto));
    const customer = response.customer;

    return {
      statusCode: response.statusCode,
      message: response.message,
      customer: customer && {
        ...customer,
        createdAt: fromTimestamp(customer.createdAt),
        updatedAt: fromTimestamp(customer.updatedAt),
      },
    };
  }
}
