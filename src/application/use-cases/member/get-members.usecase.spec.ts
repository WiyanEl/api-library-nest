import { GetMemberUseCase } from './get-members.usecase'
import { NotFoundException } from '@nestjs/common'

describe('GetMemberUseCase', () => {
  let useCase: GetMemberUseCase

  const memberRepo = {
    findAllWithBorrowCount: jest.fn(),
  }

  beforeEach(() => {
    useCase = new GetMemberUseCase(memberRepo as any)
  })

  it('should return members', async () => {
    memberRepo.findAllWithBorrowCount.mockResolvedValue([
      {
        id: 1,
        code: 'M001',
        name: 'Angga',
        borrowedCount: 1,
        getIsPenalty: jest.fn().mockReturnValue(false),
      },
    ])

    const result = await useCase.execute({})

    expect(result.length).toBe(1)
    expect(result[0].isPenalty).toBe(false)
  })

  it('should throw NotFoundException if empty', async () => {
    memberRepo.findAllWithBorrowCount.mockResolvedValue([])

    await expect(useCase.execute({}))
      .rejects
      .toThrow(NotFoundException)
  })
})