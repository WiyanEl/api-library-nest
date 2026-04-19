import type { MemberRepository } from '../../../domain/repositories/member/member.repository.interface'
import type { BookRepository } from '../../../domain/repositories/book/book.reporitory.interface'
import { LibraryDomainService } from '../../../domain/services/library.domain-service'
import type { BorrowingRepository } from '../../../domain/repositories/borrowing/borrowing.repository.interface'
import { Inject, Injectable } from '@nestjs/common'

@Injectable()
export class BorrowBookUseCase {
  constructor(
    @Inject('MemberRepository')
    private memberRepo: MemberRepository,

    @Inject('BookRepository')
    private bookRepo: BookRepository,
    
    @Inject('BorrowingRepository')
    private borrowingRepo: BorrowingRepository,
    private domainService: LibraryDomainService
  ) {}

  async execute(memberId: number, bookId: number) {
    const member = await this.memberRepo.findById(memberId)
    const book = await this.bookRepo.findById(bookId)

    const borrowedBooksCount = await this.memberRepo.countBorrowedBooks(memberId)

    this.domainService.canBorrowBook(member, borrowedBooksCount)

    this.domainService.isBookAvailable(book)

    const borrowing = await this.borrowingRepo.createBorrowing(memberId, bookId)

    return borrowing
  }
}