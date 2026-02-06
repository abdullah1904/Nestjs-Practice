import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CourseDocument = HydratedDocument<Course>;

@Schema()
export class Course {
  constructor(name: string, description: string, price: number, level: string) {
    this.name = name;
    this.description = description;
    this.price = price;
    this.level = level;
  }
  @Prop()
  name: string;

  @Prop()
  description: string;

  @Prop()
  price: number;

  @Prop()
  level: string;
}

export const CourseSchema = SchemaFactory.createForClass(Course);
