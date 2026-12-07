import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { CreateBookRequest } from '@DenHelloWorld/service-protos/dist/proto/library/library';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto implements CreateBookRequest {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  author: string;

  @ApiProperty()
  @IsInt()
  year: number;

  @ApiProperty({ minimum: 1 })
  @IsInt()
  @Min(1)
  totalCopies: number;
}
