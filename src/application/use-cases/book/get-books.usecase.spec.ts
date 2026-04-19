import { GetBooksUseCase } from './get-books.usecase'
import { NotFoundException } from '@nestjs/common'

describe('GetBooksUseCase', () => {
  let useCase: GetBooksUseCase

  const bookRepository = {
    findAllWithBorrowCount: jest.fn(),
  }

  beforeEach(() => {
    useCase = new GetBooksUseCase(bookRepository as any)
  })

  it('should return books successfully', async () => {
    const mockBooks = [
      {
        id: 1,
        code: 'JK-45',
        title: 'Harry Potter',
        author: 'J.K Rowling',
        getAvailableStock: jest.fn().mockReturnValue(5),
      },
    ]

    bookRepository.findAllWithBorrowCount.mockResolvedValue(mockBooks)

    const result = await useCase.execute({
      title: '',
      author: '',
      code: '',
    })

    expect(result).toEqual([
      {
        id: 1,
        code: 'JK-45',
        title: 'Harry Potter',
        author: 'J.K Rowling',
        stock: 5,
      },
    ])

    expect(bookRepository.findAllWithBorrowCount).toHaveBeenCalled()
  })

  it('should throw NotFoundException if no books found', async () => {
    bookRepository.findAllWithBorrowCount.mockResolvedValue([])

    await expect(
      useCase.execute({
        title: '',
        author: '',
        code: '',
      }),
    ).rejects.toThrow(NotFoundException)
  })
})