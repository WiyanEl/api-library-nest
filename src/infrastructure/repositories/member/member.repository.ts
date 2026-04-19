import { MemberRepository } from '../../../domain/repositories/member/member.repository.interface'
import { Member } from '../../../domain/entities/member/member.entity'
import { prisma } from '../../../../lib/prisma'
import { MemberFilter } from '../../../domain/filters/member/member.filter'
import { NotFoundException } from '@nestjs/common'

export class PrismaMemberRepository implements MemberRepository {
  async findAllWithBorrowCount(filter: MemberFilter): Promise<Member[]> {
    const members = await prisma.member.findMany({
      where: {
        ...(filter.name && {
          name: {
            contains: filter.name,
            mode: 'insensitive'
          }
        }),
        ...(filter.code && {
          code: filter.code,
        }),
      },
      include: {
        borrowings: {
          where: {
            returnedAt: null
          }
        }
      }
    })

    return members.map(
      (m) => 
        new Member(
          m.id,
          m.code,
          m.name,
          m.penaltyUntil,
          m.borrowings.length
        )
    )
  }

  async findById(id: number): Promise<Member> {
    const member = await prisma.member.findUnique({
      where: { id },
      include: {
        borrowings: {
          where: {
            returnedAt: null,
          },
        },
      },
    })

    if (!member) {
      throw new NotFoundException('Member tidak ditemukan')
    }

    return new Member(
      member.id,
      member.code,
      member.name,
      member.penaltyUntil,
      member.borrowings.length,
    )
  }

  async countBorrowedBooks(memberId: number) {
    return prisma.borrowing.count({
      where: {
        memberId,
        returnedAt: null,
      },
    });
  }

  async updateDatePenalty(memberId: number, penaltyUntil: Date): Promise<void> {
    await prisma.member.update({
      where: { id: memberId },
      data: { penaltyUntil }
    })
  }
}