import { Inject, Injectable } from '@nestjs/common'
import type { BorrowingRepository } from '../../../domain/repositories/borrowing/borrowing.repository.interface'
import type { MemberRepository } from '../../../domain/repositories/member/member.repository.interface'
import { LibraryDomainService } from '../../../domain/services/library.domain-service'

@Injectable()
export class ReturnBookUseCase {
  constructor(
    @Inject('BorrowingRepository')
    private borrowingRepo: BorrowingRepository,

    @Inject('MemberRepository')
    private memberRepo: MemberRepository,

    private domainService: LibraryDomainService
  ) {}

  async execute(memberId: number, bookId: number) {
    const borrowing = await this.borrowingRepo.findActiveBorrowing(memberId, bookId)

    this.domainService.checkBookOfThisMember(borrowing)

    const penaltyUntil = this.domainService.checkEstimatedPenalty(borrowing)

    await this.borrowingRepo.returnBook(memberId, bookId)

    if (penaltyUntil) {
      await this.memberRepo.updateDatePenalty(memberId, penaltyUntil)
      return {
        message: 'Buku dikembalikan, terkana sanksi 3 hari'
      }
    }

    return {
      message: 'Buku berhasil dikembalikan'
    }
  }
}