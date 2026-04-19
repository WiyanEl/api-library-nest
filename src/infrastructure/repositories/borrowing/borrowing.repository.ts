import { prisma } from '../../../../lib/prisma'
import { BorrowingRepository } from '../../../domain/repositories/borrowing/borrowing.repository.interface'
import { Borrowing } from '../../../domain/entities/borrowing/borrowing.entity'

export class PrismaBorrowingRepository implements BorrowingRepository {
  async createBorrowing(memberId: number, bookId: number): Promise<void> {
    await prisma.borrowing.create({
      data: {
        memberId,
        bookId,
        borrowedAt: new Date()
      }
    })
  }

  async returnBook(memberId: number, bookId: number): Promise<void> {
    await prisma.borrowing.updateMany({
      where: {
        memberId,
        bookId,
        returnedAt: null
      },
      data: {
        returnedAt: new Date()
      }
    })
  }

  async findActiveBorrowing(memberId: number, bookId: number): Promise<Borrowing | null> {
    return prisma.borrowing.findFirst({
      where: {
        memberId,
        bookId,
        returnedAt: null,
      },
    });
  }

  async findAll(): Promise<any[]> {
    return prisma.borrowing.findMany({
      include: {
        member: true,
        book: true,
      },
      orderBy: {
        borrowedAt: 'desc',
      },
    })
  }
}