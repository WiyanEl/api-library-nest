import { BorrowBookUseCase } from './borrow-book.usecase';

describe('BorrowBookUseCase', () => {
  let useCase: BorrowBookUseCase;

  const memberRepo = {
    findById: jest.fn(),
    countBorrowedBooks: jest.fn(),
  };

  const bookRepo = {
    findById: jest.fn(),
  };

  const borrowingRepo = {
    createBorrowing: jest.fn(),
  };

  const domainService = {
    canBorrowBook: jest.fn(),
    isBookAvailable: jest.fn(),
  };

  beforeEach(() => {
    useCase = new BorrowBookUseCase(
      memberRepo as any,
      bookRepo as any,
      borrowingRepo as any,
      domainService as any
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should borrow book successfully', async () => {
    memberRepo.findById.mockResolvedValue({ id: 1 });
    memberRepo.countBorrowedBooks.mockResolvedValue(1);
    bookRepo.findById.mockResolvedValue({ id: 1 });
    borrowingRepo.createBorrowing.mockResolvedValue({ id: 99 });

    const result = await useCase.execute(1, 1);

    expect(result).toEqual({ id: 99 });

    expect(memberRepo.findById).toHaveBeenCalledWith(1);
    expect(bookRepo.findById).toHaveBeenCalledWith(1);
    expect(memberRepo.countBorrowedBooks).toHaveBeenCalledWith(1);

    expect(domainService.canBorrowBook).toHaveBeenCalled();
    expect(domainService.isBookAvailable).toHaveBeenCalled();

    expect(borrowingRepo.createBorrowing)
      .toHaveBeenCalledWith(1, 1);
  });

  it('should throw error if member already borrowed 2 books', async () => {
    memberRepo.findById.mockResolvedValue({});
    memberRepo.countBorrowedBooks.mockResolvedValue(2);

    domainService.canBorrowBook.mockImplementation(() => {
      throw new Error('Member tidak boleh meminjam lebih dari 2 buku');
    });

    await expect(useCase.execute(1, 1))
      .rejects
      .toThrow('Member tidak boleh meminjam lebih dari 2 buku');

    expect(domainService.canBorrowBook).toHaveBeenCalled();
  });

  it('should throw if member has penalty', async () => {
    memberRepo.findById.mockResolvedValue({})
    memberRepo.countBorrowedBooks.mockResolvedValue(1)
    bookRepo.findById.mockResolvedValue({})

    domainService.canBorrowBook.mockImplementation(() => {
      throw new Error('Member sedang dalam masa sanksi')
    })

    await expect(useCase.execute(1, 1))
      .rejects
      .toThrow('Member sedang dalam masa sanksi')
  })

  it('should throw if book is not available', async () => {
    memberRepo.findById.mockResolvedValue({})
    memberRepo.countBorrowedBooks.mockResolvedValue(1)
    bookRepo.findById.mockResolvedValue({})

    domainService.canBorrowBook.mockImplementation(() => true)

    domainService.isBookAvailable.mockImplementation(() => {
      throw new Error('Buku sedang dipinjam anggota lain')
    })

    await expect(useCase.execute(1, 1))
      .rejects
      .toThrow('Buku sedang dipinjam anggota lain')
  })

  it('should throw error if member not found', async () => {
    memberRepo.findById.mockResolvedValue(null);

    await expect(useCase.execute(1, 1))
      .rejects
      .toThrow();
  });

  it('should throw error if book not found', async () => {
    memberRepo.findById.mockResolvedValue({});
    memberRepo.countBorrowedBooks.mockResolvedValue(0);
    bookRepo.findById.mockResolvedValue(null);

    await expect(useCase.execute(1, 1))
      .rejects
      .toThrow();
  });
});