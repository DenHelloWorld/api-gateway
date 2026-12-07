import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateBookDto } from './dto/create-book.dto';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { LibraryServiceGrpcClient } from './library-grpc-client.interface';
import { fromTimestamp } from '../common/timestamp.util';
import { Book } from '../generated/proto/library/book';
import { BorrowRecord } from '../generated/proto/library/borrow_record';
import { BookModel, BorrowRecordModel } from './library-response.model';

export const LIBRARY_SERVICE_NAME = 'LibraryService';

@Injectable()
export class LibraryService implements OnModuleInit {
  private libraryServiceClient: LibraryServiceGrpcClient;

  @Inject(LIBRARY_SERVICE_NAME)
  private readonly client: ClientGrpc;

  public onModuleInit(): void {
    this.libraryServiceClient =
      this.client.getService<LibraryServiceGrpcClient>(LIBRARY_SERVICE_NAME);
  }

  public async createBook(dto: CreateBookDto): Promise<BookModel | undefined> {
    const response = await firstValueFrom(this.libraryServiceClient.createBook(dto));
    return this.toBookModel(response.data);
  }

  public async getBook(id: string): Promise<BookModel | undefined> {
    const response = await firstValueFrom(this.libraryServiceClient.getBook({ id }));
    return this.toBookModel(response.data);
  }

  public async listBooks(): Promise<(BookModel | undefined)[]> {
    const response = await firstValueFrom(this.libraryServiceClient.listBooks({}));
    return response.data.map((book) => this.toBookModel(book));
  }

  public async borrowBook(
    bookId: string,
    dto: BorrowBookDto,
  ): Promise<BorrowRecordModel | undefined> {
    const response = await firstValueFrom(
      this.libraryServiceClient.borrowBook({ bookId, customerId: dto.customerId }),
    );
    return this.toBorrowRecordModel(response.data);
  }

  public async returnBook(
    bookId: string,
    dto: BorrowBookDto,
  ): Promise<BorrowRecordModel | undefined> {
    const response = await firstValueFrom(
      this.libraryServiceClient.returnBook({ bookId, customerId: dto.customerId }),
    );
    return this.toBorrowRecordModel(response.data);
  }

  private toBookModel(book: Book | undefined): BookModel | undefined {
    return (
      book && {
        ...book,
        createdAt: fromTimestamp(book.createdAt),
        updatedAt: fromTimestamp(book.updatedAt),
      }
    );
  }

  private toBorrowRecordModel(record: BorrowRecord | undefined): BorrowRecordModel | undefined {
    return (
      record && {
        ...record,
        borrowedAt: fromTimestamp(record.borrowedAt),
        returnedAt: fromTimestamp(record.returnedAt),
      }
    );
  }
}
