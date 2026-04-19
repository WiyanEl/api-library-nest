import { BookRepository } from '../../../domain/repositories/book/book.reporitory.interface'
import { Book } from '../../../domain/entities/book/book.entity'
import { prisma } from '../../../../lib/prisma'
import { BookFilter } from '../../../domain/filters/book/book.filter'
import { NotFoundException } from '@nestjs/common'

export class PrismaBookRepository implements BookRepository {
  async findAllWithBorrowCount(filter: BookFilter): Promise<Book[]> {
    const books = await prisma.book.findMany({
      where: {
        ...(filter.title && {
          title: {
            contains: filter.title,
            mode: 'insensitive',
          },
        }),
        ...(filter.author && {
          author: {
            contains: filter.author,
            mode: 'insensitive',
          },
        }),
        ...(filter.code && {
          code: filter.code,
        }),
      },
      include: {
        borrowings: {
          where: {
            returnedAt: null
          }
        }
      }
    })

    return books.map(
      (b) => 
        new Book(
          b.id,
          b.code,
          b.title,
          b.author,
          b.stock,
          b.borrowings.length
        )
    )
  }

  async findById(id: number): Promise<Book> {
    const book = await prisma.book.findUnique({
      where: { id },
      include: {
        borrowings: {
          where: {
            returnedAt: null,
          },
        },
      },
    })

    if (!book) {
      throw new NotFoundException('Buku tidak ditemukan')
    }

    return new Book(
      book.id,
      book.code,
      book.title,
      book.author,
      book.stock,
      book.borrowings.length
    )
  }
}