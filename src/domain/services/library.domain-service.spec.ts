import { LibraryDomainService } from './library.domain-service'

describe('LibraryDomainService', () => {
  const service = new LibraryDomainService();

  it('should block if member has penalty', () => {
    expect(() =>
      service.canBorrowBook(
        { getIsPenalty: () => true } as any,
        0
      )
    ).toThrow();
  });

  it('should block if stock habis', () => {
    expect(() =>
      service.isBookAvailable({
        stock: 1,
        borrowedCount: 1
      } as any)
    ).toThrow();
  });
});