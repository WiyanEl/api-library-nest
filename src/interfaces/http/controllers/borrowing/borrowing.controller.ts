import { Controller, Get, HttpCode } from '@nestjs/common'
import { GetBorrowingUseCase } from '../../../../application/use-cases/borrowing/get-borrowings.usecase'
import { successResponse } from '../../../../common/response/response.util'

@Controller('borrowings')
export class BorrowingController {
  constructor(
    private readonly getBorrowingUseCase: GetBorrowingUseCase
  ) {}

  @Get()
  @HttpCode(200)
  async getBorrowings() {
    const borrowings = await this.getBorrowingUseCase.execute()

    return successResponse(borrowings, 'Data Peminjaman ditemukan')
  }
}