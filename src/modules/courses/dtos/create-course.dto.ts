import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateCourseDto {
  constructor(name: string, description: string, price: number, level: string) {
    this.name = name;
    this.description = description;
    this.price = price;
    this.level = level;
  }
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsNotEmpty()
  @IsString()
  level: string;

  @IsNotEmpty()
  @IsNumber()
  price: number;
}
