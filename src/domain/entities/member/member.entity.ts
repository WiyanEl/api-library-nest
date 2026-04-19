export class Member {
  constructor(
    public id: number,
    public code: string,
    public name: string,
    public penaltyUntil: Date | null,
    public borrowedCount: number = 0
  ) {}

  getIsPenalty(): boolean {
    if (!this.penaltyUntil) return false

    const now = new Date()

    return this.penaltyUntil.getTime() > now.getTime()
  }
}