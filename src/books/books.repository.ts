import { Injectable } from '@nestjs/common';
import { BookEntity } from './book.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class BooksRepository {
  private readonly items: BookEntity[] = [];

  findAll(): BookEntity[] {
    return this.items.slice();
  }

  findById(id: string): BookEntity | undefined {
    return this.items.find((b) => b.id === id);
  }

  create(payload: Omit<BookEntity, 'id'>): BookEntity {
    const book: BookEntity = { id: uuidv4(), ...payload };
    this.items.push(book);
    return book;
  }

  update(id: string, patch: Partial<BookEntity>): BookEntity | undefined {
    const book = this.findById(id);
    if (!book) return undefined;
    Object.assign(book, patch);
    return book;
  }

  remove(id: string): boolean {
    const idx = this.items.findIndex((b) => b.id === id);
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  }
}
