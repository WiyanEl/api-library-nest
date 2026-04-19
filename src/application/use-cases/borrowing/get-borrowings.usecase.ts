import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import type { BorrowingRepository } from '../../../domain/repositories/borrowing/borrowing.repository.interface'

@Injectable()
export class GetBorrowingUseCase {
  constructor(
    @Inject('BorrowingRepository')
    private borrowingRepo: BorrowingRepository
  ) {}

  async execute() {
    const borrowings = await this.borrowingRepo.findAll()

    if (!borrowings || borrowings.length === 0) {
      throw new NotFoundException('Data Peminjaman Tidak Ditemukan')
    }

    return borrowings.map((b) => ({
      id: b.id,
      member: {
        code: b.member.code,
        name: b.member.name,
      },
      book: {
        code: b.book.code,
        title: b.book.title,
      },
      borrowedAt: b.borrowedAt,
      returnedAt: b.returnedAt,
    }))
  }
}