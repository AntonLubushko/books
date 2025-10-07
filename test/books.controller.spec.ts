import { Test, TestingModule } from '@nestjs/testing';
import { BooksController } from '../src/books/books.controller';
import { BooksService } from '../src/books/books.service';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { BooksRepository } from '../src/books/books.repository';

describe('BooksController', () => {
  let controller: BooksController;
  let service: BooksService;
  const mockBooks = [
    {
      id: '1',
      title: 'Book 1',
      author: 'Author',
      publishedDate: '2025-01-01',
      genre: 'Fiction',
    },
  ];

  const mockBooksRepository = {
    findAll: jest.fn().mockReturnValue(mockBooks),
    findById: jest.fn((id: string) => mockBooks.find((b) => b.id === id)),
    update: jest.fn((id: string, dto) => {
      const book = mockBooks.find((b) => b.id === id);
      if (!book) return null;
      return { ...book, ...dto };
    }),
    create: jest.fn((dto) => ({ id: '2', ...dto })),
    remove: jest.fn((id) => {
      const index = mockBooks.findIndex((b) => b.id === id);
      if (index === -1) return null;
      return mockBooks.splice(index, 1)[0];
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BooksController],
      providers: [
        BooksService,
        {
          provide: BooksRepository,
          useValue: mockBooksRepository,
        },
      ],
    }).compile();

    controller = module.get<BooksController>(BooksController);
    service = module.get<BooksService>(BooksService);
  });

  it('should return all books', () => {
    const result = service.getAll();
    expect(controller.getAll()).toEqual(result);
  });

  it('should return one book by id', () => {
    const book = controller.getById('1');
    expect(book).toHaveProperty('id', '1');
  });

  it('should throw NotFoundException for non-existing book', () => {
    expect(() => controller.getById('999')).toThrow(NotFoundException);
  });

  it('should create a book', () => {
    const book = controller.create({
      title: 'New',
      author: 'Author',
      genre: 'Detective',
      publishedDate: new Date().toISOString(),
    });
    expect(book).toHaveProperty('title', 'New');
  });

  it('should throw BadRequestException for invalid data', () => {
    expect(() => controller.create({} as any)).toThrow(BadRequestException);
  });

  it('should update a book', () => {
    const updated = controller.update('1', { title: 'Updated' });
    expect(updated.title).toBe('Updated');
  });

  it('should remove a book', async () => {
    expect(mockBooks.length).toBe(1);
    expect(mockBooks[0].id).toBe('1');

    const deleted = mockBooksRepository.remove('1');

    expect(deleted).toHaveProperty('id', '1');
    expect(deleted).toHaveProperty('title', 'Book 1');

    expect(mockBooks.length).toBe(0);
  });
});
