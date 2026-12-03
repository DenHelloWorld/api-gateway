import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateBookDto } from './dto/create-book.dto';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { LibraryServiceGrpcClient } from './library-grpc-client.interface';
import { fromTimestamp } from '../common/timestamp.util';
import { Book } from '@DenHelloWorld/service-protos/dist/proto/library/book';
import { BorrowRecord } from '@DenHelloWorld/service-protos/dist/proto/library/borrow_record';

export const LIBRARY_SERVICE_NAME = 'LibraryService';

@Injectable()
export class LibraryService implements OnModuleInit {
  private libraryServiceClient: LibraryServiceGrpcClient;

  @Inject(LIBRARY_SERVICE_NAME)
  private readonly client: ClientGrpc;

  onModuleInit() {
    this.libraryServiceClient =
      this.client.getService<LibraryServiceGrpcClient>(LIBRARY_SERVICE_NAME);
  }

  async createBook(dto: CreateBookDto) {
    const response = await firstValueFrom(this.libraryServiceClient.createBook(dto));
    return this.toBookJson(response.data);
  }

  async getBook(id: string) {
    const response = await firstValueFrom(this.libraryServiceClient.getBook({ id }));
    return this.toBookJson(response.data);
  }

  async listBooks() {
    const response = await firstValueFrom(this.libraryServiceClient.listBooks({}));
    return response.data.map((book) => this.toBookJson(book));
  }

  async borrowBook(bookId: string, dto: BorrowBookDto) {
    const response = await firstValueFrom(
      this.libraryServiceClient.borrowBook({ bookId, customerId: dto.customerId }),
    );
    return this.toBorrowRecordJson(response.data);
  }

  async returnBook(bookId: string, dto: BorrowBookDto) {
    const response = await firstValueFrom(
      this.libraryServiceClient.returnBook({ bookId, customerId: dto.customerId }),
    );
    return this.toBorrowRecordJson(response.data);
  }

  private toBookJson(book: Book | undefined) {
    return (
      book && {
        ...book,
        createdAt: fromTimestamp(book.createdAt),
        updatedAt: fromTimestamp(book.updatedAt),
      }
    );
  }

  private toBorrowRecordJson(record: BorrowRecord | undefined) {
    return (
      record && {
        ...record,
        borrowedAt: fromTimestamp(record.borrowedAt),
        returnedAt: fromTimestamp(record.returnedAt),
      }
    );
  }
}
