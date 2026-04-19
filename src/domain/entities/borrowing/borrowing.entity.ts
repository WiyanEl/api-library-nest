export class Borrowing {
  constructor(
    public id: number,
    public memberId: number,
    public bookId: number,
    public borrowedAt: Date | null,
    public returnedAt: Date | null,
  ) {}
}