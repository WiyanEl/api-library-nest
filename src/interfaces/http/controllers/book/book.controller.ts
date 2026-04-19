import { Controller, Get, Post, Query, Body, HttpCode } from '@nestjs/common'
import { GetBooksUseCase } from '../../../../application/use-cases/book/get-books.usecase'
import { successResponse } from '../../../../common/response/response.util'
import { BorrowingDto } from '../../../../domain/request/borrowing/borrowing.request'
import { BorrowBookUseCase } from '../../../../application/use-cases/book/borrow-book.usecase'
import { ReturnBookUseCase } from '../../../../application/use-cases/book/return-book.usecase'

@Controller('books')
export class BooksController {
  constructor(
    private readonly getBookUseCase: GetBooksUseCase,
    private readonly borrowBookUseCase: BorrowBookUseCase,
    private readonly returnBookUseCase: ReturnBookUseCase
  ) {}

  @Get()
  @HttpCode(200)
  async getBooks(
    @Query('title') title?: string,
    @Query('author') author?: string,
    @Query('code') code?: string
  ) {
    const books = await this.getBookUseCase.execute({
      title,
      author,
      code,
    })

    return successResponse(books, 'Data Buku ditemukan')
  }

  @Post('borrowing')
  async borrowBook(@Body() borrowingDto: BorrowingDto) {
    const { memberId, bookId } = borrowingDto

    const borrowing = await this.borrowBookUseCase.execute(memberId, bookId)

    return successResponse(borrowing, 'Data Peminjaman Buku Berhasil disimpan')
  }

  @Post('return')
  async returnBook(@Body() borrowingDto: BorrowingDto) {
    const { memberId, bookId } = borrowingDto

    const result = await this.returnBookUseCase.execute(memberId, bookId)

    return successResponse(result, 'Pengembalian buku berhasil')
  }
}