import { NotFoundException, Inject, Injectable } from '@nestjs/common'
import type { BookRepository } from '../../../domain/repositories/book/book.reporitory.interface'
import { BookFilter } from '../../../domain/filters/book/book.filter'

@Injectable()
export class GetBooksUseCase {
  constructor(
    @Inject('BookRepository')
    private bookRepository: BookRepository
  ) {}

  async execute(filter: BookFilter) {
    const { title, author, code } = filter;
    const books = await this.bookRepository.findAllWithBorrowCount({
      title,
      author,
      code,
    })
    
    if (!books || books.length === 0) {
      throw new NotFoundException('Data Buku Tidak Ditemukan')
    }

    return books.map((book) => ({
      id: book.id,
      code: book.code,
      title: book.title,
      author: book.author,
      stock: book.getAvailableStock()
    }))
  }
}