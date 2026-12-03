import { Body, Controller, Get, Param, Post, UseFilters } from '@nestjs/common';
import { LibraryService } from './library.service';
import { CreateBookDto } from './dto/create-book.dto';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { GrpcToHttpFilter } from '../common/grpc-to-http.filter';

@Controller('books')
@UseFilters(GrpcToHttpFilter)
export class LibraryController {
  constructor(private readonly libraryService: LibraryService) {}

  @Post()
  createBook(@Body() dto: CreateBookDto) {
    return this.libraryService.createBook(dto);
  }

  @Get()
  listBooks() {
    return this.libraryService.listBooks();
  }

  @Get(':id')
  getBook(@Param('id') id: string) {
    return this.libraryService.getBook(id);
  }

  @Post(':id/borrow')
  borrowBook(@Param('id') id: string, @Body() dto: BorrowBookDto) {
    return this.libraryService.borrowBook(id, dto);
  }

  @Post(':id/return')
  returnBook(@Param('id') id: string, @Body() dto: BorrowBookDto) {
    return this.libraryService.returnBook(id, dto);
  }
}
