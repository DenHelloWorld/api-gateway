import { Body, Controller, Get, HttpStatus, Param, Post, UseFilters } from '@nestjs/common';
import { LibraryService } from './library.service';
import { CreateBookDto } from './dto/create-book.dto';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { GrpcToHttpFilter } from '../common/grpc-to-http.filter';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('books')
@Controller('books')
@UseFilters(GrpcToHttpFilter)
export class LibraryController {
  constructor(private readonly libraryService: LibraryService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Book created' })
  createBook(@Body() dto: CreateBookDto) {
    return this.libraryService.createBook(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all books' })
  @ApiResponse({ status: HttpStatus.OK, description: 'List of books' })
  listBooks() {
    return this.libraryService.listBooks();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a book by id' })
  @ApiParam({ name: 'id', description: 'Book id' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Book found' })
  getBook(@Param('id') id: string) {
    return this.libraryService.getBook(id);
  }

  @Post(':id/borrow')
  @ApiOperation({ summary: 'Borrow a book' })
  @ApiParam({ name: 'id', description: 'Book id' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Book borrowed' })
  borrowBook(@Param('id') id: string, @Body() dto: BorrowBookDto) {
    return this.libraryService.borrowBook(id, dto);
  }

  @Post(':id/return')
  @ApiOperation({ summary: 'Return a borrowed book' })
  @ApiParam({ name: 'id', description: 'Book id' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Book returned' })
  returnBook(@Param('id') id: string, @Body() dto: BorrowBookDto) {
    return this.libraryService.returnBook(id, dto);
  }
}
