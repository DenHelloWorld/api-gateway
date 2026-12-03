import { Observable } from 'rxjs';
import {
  CreateBookRequest,
  CreateBookResponse,
  GetBookRequest,
  GetBookResponse,
  ListBooksRequest,
  ListBooksResponse,
  BorrowBookRequest,
  BorrowBookResponse,
  ReturnBookRequest,
  ReturnBookResponse,
} from '@DenHelloWorld/service-protos/dist/proto/library/library';

export interface LibraryServiceGrpcClient {
  createBook(request: CreateBookRequest): Observable<CreateBookResponse>;
  getBook(request: GetBookRequest): Observable<GetBookResponse>;
  listBooks(request: ListBooksRequest): Observable<ListBooksResponse>;
  borrowBook(request: BorrowBookRequest): Observable<BorrowBookResponse>;
  returnBook(request: ReturnBookRequest): Observable<ReturnBookResponse>;
}
