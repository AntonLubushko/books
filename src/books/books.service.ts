import { Injectable, NotFoundException } from '@nestjs/common';
import { BooksRepository } from './books.repository';
import { CreateBookDto } from './dtos/create-book.dto';
import { UpdateBookDto } from './dtos/update-book.dto';
import { BookEntity } from './book.entity';

@Injectable()
export class BooksService {
  constructor(private readonly booksRepository: BooksRepository) {}

  getAll(): BookEntity[] {
    return this.booksRepository.findAll();
  }

  getById(id: string): BookEntity {
    const book = this.booksRepository.findById(id);
    if (!book)
      throw new NotFoundException({
        message: 'Book not found',
        code: 'BOOK_NOT_FOUND',
      });
    return book;
  }

  create(dto: CreateBookDto): BookEntity {
    return this.booksRepository.create(dto as Omit<BookEntity, 'id'>);
  }

  update(id: string, dto: UpdateBookDto): BookEntity {
    const updated = this.booksRepository.update(id, dto as Partial<BookEntity>);
    if (!updated)
      throw new NotFoundException({
        message: 'Book not found',
        code: 'BOOK_NOT_FOUND',
      });
    return updated;
  }

  delete(id: string): void {
    const ok = this.booksRepository.remove(id);
    if (!ok)
      throw new NotFoundException({
        message: 'Book not found',
        code: 'BOOK_NOT_FOUND',
      });
  }
}
