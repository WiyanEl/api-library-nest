import { Book } from '../entities/book/book.entity'
import { Member } from '../entities/member/member.entity'
import { Borrowing } from '../entities/borrowing/borrowing.entity'
import { BadRequestException } from '@nestjs/common'

export class LibraryDomainService {
  canBorrowBook(member: Member, borrowedBooksCount: number): boolean {
    if (borrowedBooksCount >= 2) {
      throw new BadRequestException('Member tidak boleh meminjam lebih dari 2 buku')
    }

    if (member.getIsPenalty()) {
      throw new BadRequestException('Member sedang dalam masa sanksi')
    }

    return true
  }

  isBookAvailable(book: Book): boolean {
    if (book.borrowedCount > 0 && book.stock <= book.borrowedCount) {
      throw new BadRequestException('Buku sedang dipinjam anggota lain')
    }

    return true
  }

  checkBookOfThisMember(borrowing: Borrowing | null): boolean {
    if (!borrowing) {
      throw new BadRequestException('Buku ini tidak sedang dipinjam oleh member ini')
    }

    return true
  }

  checkEstimatedPenalty(borrowing: Borrowing | null): Date | null {
  if (!borrowing) {
    throw new BadRequestException('Data peminjaman tidak ditemukan')
  }

  if (!borrowing.borrowedAt) {
    throw new BadRequestException('Tanggal peminjaman tidak valid')
  }

  const now = new Date()
  const borrowedAt = new Date(borrowing.borrowedAt)

  const diffDays = Math.floor(
    (now.getTime() - borrowedAt.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays > 7) {
    const penaltyUntil = new Date()
    penaltyUntil.setDate(penaltyUntil.getDate() + 3)
    return penaltyUntil
  }

  return null
}
}