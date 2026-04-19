import { IsNotEmpty, IsNumber } from 'class-validator'

export class BorrowingDto {
  @IsNotEmpty()
  @IsNumber()
  memberId: number;
  
  @IsNotEmpty()
  @IsNumber()
  bookId: number;
}