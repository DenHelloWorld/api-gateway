import { Module } from '@nestjs/common';
import { ClientOptions, ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { join } from 'path';
import { LibraryController } from './library.controller';
import { LibraryService, LIBRARY_SERVICE_NAME } from './library.service';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: LIBRARY_SERVICE_NAME,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService): ClientOptions => ({
          transport: Transport.GRPC,
          options: {
            package: 'library.v1',
            url: configService.get<string>('LIBRARY_SERVICE_URL', 'localhost:50052'),
            protoPath: join(process.cwd(), 'dist/proto/library/library.proto'),
            loader: {
              includeDirs: [join(process.cwd(), 'dist')],
            },
          },
        }),
      },
    ]),
  ],
  controllers: [LibraryController],
  providers: [LibraryService],
})
export class LibraryModule {}
