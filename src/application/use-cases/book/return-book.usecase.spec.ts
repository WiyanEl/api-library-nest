import { ReturnBookUseCase } from './return-book.usecase';

describe('ReturnBookUseCase', () => {
  let useCase: ReturnBookUseCase;

  const borrowingRepo = {
    findActiveBorrowing: jest.fn(),
    returnBook: jest.fn(),
  };

  const memberRepo = {
    updateDatePenalty: jest.fn(),
  };

  const domainService = {
    checkBookOfThisMember: jest.fn(),
    checkEstimatedPenalty: jest.fn(),
  };

  beforeEach(() => {
    useCase = new ReturnBookUseCase(
      borrowingRepo as any,
      memberRepo as any,
      domainService as any,
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return book successfully without penalty', async () => {
    borrowingRepo.findActiveBorrowing.mockResolvedValue({ id: 1 });

    domainService.checkBookOfThisMember.mockImplementation(() => {});
    domainService.checkEstimatedPenalty.mockReturnValue(null);

    const result = await useCase.execute(1, 1);

    expect(result).toEqual({
      message: 'Buku berhasil dikembalikan',
    });

    expect(borrowingRepo.returnBook).toHaveBeenCalledWith(1, 1);
    expect(memberRepo.updateDatePenalty).not.toHaveBeenCalled();
  });

  it('should return book and apply penalty if late', async () => {
    const penaltyDate = new Date();

    borrowingRepo.findActiveBorrowing.mockResolvedValue({ id: 1 });

    domainService.checkBookOfThisMember.mockImplementation(() => {});
    domainService.checkEstimatedPenalty.mockReturnValue(penaltyDate);

    const result = await useCase.execute(1, 1);

    expect(result).toEqual({
      message: 'Buku dikembalikan, terkana sanksi 3 hari',
    });

    expect(memberRepo.updateDatePenalty)
      .toHaveBeenCalledWith(1, penaltyDate);
  });

  it('should throw error if book not borrowed by member', async () => {
    borrowingRepo.findActiveBorrowing.mockResolvedValue(null);

    domainService.checkBookOfThisMember.mockImplementation(() => {
      throw new Error('Buku bukan milik member');
    });

    await expect(useCase.execute(1, 1))
      .rejects
      .toThrow('Buku bukan milik member');
  });
});