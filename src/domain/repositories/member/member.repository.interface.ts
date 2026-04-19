import { Member } from '../../entities/member/member.entity'
import { MemberFilter } from '../../filters/member/member.filter'

export interface MemberRepository {
  findAllWithBorrowCount(filter: MemberFilter): Promise<Member[]>
  findById(id: number): Promise<Member>
  countBorrowedBooks(memberId: number): Promise<number>
  updateDatePenalty(memberId: number, penaltyUntil: Date): Promise<void>
}