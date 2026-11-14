import { Type } from 'class-transformer';
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  Min,
  MinLength,
  ArrayMinSize,
  IsArray,
  IsNumber,
} from 'class-validator';

export class CreateStudentAccountDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{6}-\d{4}$/, {
    message: 'Student ID must follow the format 000000-0000',
  })
  id: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(100)
  password: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  first_name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  last_name: string;

  @IsEmail()
  @MaxLength(255)
  email: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  section_id: number;


  @IsArray()
  @ArrayMinSize(1)
  @IsNumber({}, { each: true })
  embedding: number[];
}