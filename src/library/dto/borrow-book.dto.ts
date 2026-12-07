import { IsNotEmpty, IsString } from 'class-validator';
import { BorrowBookRequest } from '@DenHelloWorld/service-protos/dist/proto/library/library';
import { ApiProperty, ApiSchema } from '@nestjs/swagger';

@ApiSchema({ name: 'BorrowBook' })
export class BorrowBookDto implements Omit<BorrowBookRequest, 'bookId'> {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  customerId: string;
}
