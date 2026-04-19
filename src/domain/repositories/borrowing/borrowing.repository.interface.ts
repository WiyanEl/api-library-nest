import { Borrowing } from '../../entities/borrowing/borrowing.entity'

export interface BorrowingRepository {
  createBorrowing(memberId: number, bookId: number): Promise<void>
  findActiveBorrowing(memberId: number, bookId: number): Promise<Borrowing | null>
  returnBook(memberId: number, bookId: number): Promise<void>
  findAll(): Promise<any[]>
}