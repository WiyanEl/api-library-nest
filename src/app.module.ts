import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { BooksController } from './interfaces/http/controllers/book/book.controller'
import { MembersController } from './interfaces/http/controllers/member/member.controller'
import { BorrowingController } from './interfaces/http/controllers/borrowing/borrowing.controller'
import { PrismaMemberRepository } from './infrastructure/repositories/member/member.repository'
import { PrismaBookRepository } from './infrastructure/repositories/book/book.repository'
import { PrismaBorrowingRepository } from './infrastructure/repositories/borrowing/borrowing.repository'
import { LibraryDomainService } from './domain/services/library.domain-service'
import { BorrowBookUseCase } from './application/use-cases/book/borrow-book.usecase'
import { GetBooksUseCase } from './application/use-cases/book/get-books.usecase'
import { GetMemberUseCase } from './application/use-cases/member/get-members.usecase'
import { ReturnBookUseCase } from './application/use-cases/book/return-book.usecase'
import { GetBorrowingUseCase } from './application/use-cases/borrowing/get-borrowings.usecase'

@Module({
  imports: [],
  controllers: [AppController, BooksController, MembersController, BorrowingController],
  providers: [
    AppService,
    {
      provide: 'MemberRepository',
      useClass: PrismaMemberRepository,
    },
    {
      provide: 'BookRepository',
      useClass: PrismaBookRepository,
    },
    {
      provide: 'BorrowingRepository',
      useClass: PrismaBorrowingRepository,
    },
    LibraryDomainService,
    BorrowBookUseCase,
    GetBooksUseCase,
    GetMemberUseCase,
    ReturnBookUseCase,
    GetBorrowingUseCase
  ],
})
export class AppModule {}
