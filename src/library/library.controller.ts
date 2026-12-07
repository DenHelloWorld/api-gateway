import { Body, Controller, Get, HttpStatus, Param, Post, UseFilters } from '@nestjs/common';
import { LibraryService } from './library.service';
import { BookModel, BorrowRecordModel } from './library-response.model';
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
  public createBook(@Body() dto: CreateBookDto): Promise<BookModel | undefined> {
    return this.libraryService.createBook(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all books' })
  @ApiResponse({ status: HttpStatus.OK, description: 'List of books' })
  public listBooks(): Promise<(BookModel | undefined)[]> {
    return this.libraryService.listBooks();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a book by id' })
  @ApiParam({ name: 'id', description: 'Book id' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Book found' })
  public getBook(@Param('id') id: string): Promise<BookModel | undefined> {
    return this.libraryService.getBook(id);
  }

  @Post(':id/borrow')
  @ApiOperation({ summary: 'Borrow a book' })
  @ApiParam({ name: 'id', description: 'Book id' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Book borrowed' })
  public borrowBook(
    @Param('id') id: string,
    @Body() dto: BorrowBookDto,
  ): Promise<BorrowRecordModel | undefined> {
    return this.libraryService.borrowBook(id, dto);
  }

  @Post(':id/return')
  @ApiOperation({ summary: 'Return a borrowed book' })
  @ApiParam({ name: 'id', description: 'Book id' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Book returned' })
  public returnBook(
    @Param('id') id: string,
    @Body() dto: BorrowBookDto,
  ): Promise<BorrowRecordModel | undefined> {
    return this.libraryService.returnBook(id, dto);
  }
}
