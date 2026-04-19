import { GetBorrowingUseCase } from './get-borrowings.usecase'
import { NotFoundException } from '@nestjs/common'

describe('GetBorrowingUseCase', () => {
  let useCase: GetBorrowingUseCase

  const borrowingRepo = {
    findAll: jest.fn(),
  }

  beforeEach(() => {
    useCase = new GetBorrowingUseCase(borrowingRepo as any)
  })

  it('should return borrowing data', async () => {
    borrowingRepo.findAll.mockResolvedValue([
      {
        id: 1,
        member: { code: 'M001', name: 'Angga' },
        book: { code: 'JK-45', title: 'Harry Potter' },
        borrowedAt: new Date(),
        returnedAt: null,
      },
    ])

    const result = await useCase.execute()

    expect(result.length).toBe(1)
    expect(result[0].member.name).toBe('Angga')
  })

  it('should throw NotFoundException if empty', async () => {
    borrowingRepo.findAll.mockResolvedValue([])

    await expect(useCase.execute())
      .rejects
      .toThrow(NotFoundException)
  })
})