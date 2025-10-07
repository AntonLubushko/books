import { IsISO8601, IsNotEmpty, IsString } from 'class-validator';

export class CreateBookDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  author: string;

  @IsNotEmpty()
  @IsISO8601()
  publishedDate: string;

  @IsNotEmpty()
  @IsString()
  genre: string;
}
