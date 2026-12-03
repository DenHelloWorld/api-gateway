import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { join } from 'path';
import { UsersController } from './users.controller';
import { UsersService, USER_SERVICE_NAME } from './users.service';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: USER_SERVICE_NAME,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.GRPC,
          options: {
            package: 'user',
            url: configService.get<string>('USER_SERVICE_URL', 'localhost:50051'),
            protoPath: join(
              process.cwd(),
              'node_modules/@DenHelloWorld/service-protos/dist/src/proto/users/user.proto',
            ),
            loader: {
              includeDirs: [
                join(process.cwd(), 'node_modules/@DenHelloWorld/service-protos/dist/src'),
              ],
            },
          },
        }),
      },
    ]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
