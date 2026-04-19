import { Book } from '../../entities/book/book.entity'
import { BookFilter } from '../../filters/book/book.filter'

export interface BookRepository {
  findAllWithBorrowCount(filter: BookFilter): Promise<Book[]>
  findById(id: number): Promise<Book>
}