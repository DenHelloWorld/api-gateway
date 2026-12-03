import { IsNotEmpty, IsString } from 'class-validator';
import { BorrowBookRequest } from '@DenHelloWorld/service-protos/dist/proto/library/library';

export class BorrowBookDto implements Omit<BorrowBookRequest, 'bookId'> {
  @IsString()
  @IsNotEmpty()
  customerId: string;
}
