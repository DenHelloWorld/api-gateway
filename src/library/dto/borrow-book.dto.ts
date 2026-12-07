import { IsNotEmpty, IsString } from 'class-validator';
import { BorrowBookRequest } from '@DenHelloWorld/service-protos/dist/proto/library/library';
import { ApiProperty } from '@nestjs/swagger';

export class BorrowBookDto implements Omit<BorrowBookRequest, 'bookId'> {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  customerId: string;
}
