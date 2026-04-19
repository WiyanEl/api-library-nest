import { NotFoundException, Inject, Injectable } from '@nestjs/common'
import type { MemberRepository } from '../../../domain/repositories/member/member.repository.interface'
import { MemberFilter } from '../../../domain/filters/member/member.filter'

@Injectable()
export class GetMemberUseCase {
  constructor(
    @Inject('MemberRepository')
    private memberRepository: MemberRepository
  ) {}

  async execute(filter: MemberFilter) {
    const { code, name } = filter
    const members = await this.memberRepository.findAllWithBorrowCount({
      code,
      name
    })

    if (!members || members.length === 0) {
      throw new NotFoundException('Data Member Tidak Ditemukan')
    }

    return members.map((member) => ({
      id: member.id,
      code: member.code,
      name: member.name,
      isPenalty: member.getIsPenalty(),
      borrowBook: member.borrowedCount
    }))
  }
}