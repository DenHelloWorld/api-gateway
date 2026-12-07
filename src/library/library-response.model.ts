import { Book } from '../generated/proto/library/book';
import { BorrowRecord } from '../generated/proto/library/borrow_record';

export interface BookModel extends Omit<Book, 'createdAt' | 'updatedAt'> {
  createdAt: string | undefined;
  updatedAt: string | undefined;
}

export interface BorrowRecordModel extends Omit<BorrowRecord, 'borrowedAt' | 'returnedAt'> {
  borrowedAt: string | undefined;
  returnedAt: string | undefined;
}
