import { Controller, Get, Query, HttpCode } from '@nestjs/common'
import { GetMemberUseCase } from '../../../../application/use-cases/member/get-members.usecase'
import { successResponse } from '../../../../common/response/response.util'

@Controller('members')
export class MembersController {
  constructor(
    private readonly getMemberUseCase: GetMemberUseCase
  ) {}

  @Get()
  @HttpCode(200)
  async getMembers(
    @Query('code') code?: string,
    @Query('name') name?: string
  ) {
    const members = await this.getMemberUseCase.execute({
      code,
      name
    })

    return successResponse(members, 'Data Member ditemukan')
  }
}