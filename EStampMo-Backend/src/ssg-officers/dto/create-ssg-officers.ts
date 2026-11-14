import { IsInt, IsNotEmpty, IsString, Matches, MaxLength } from "class-validator";

export class CreateSsgOfficerDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsString()
  @Matches(/^\d{6}-\d{4}$/)
  student_id: string;

  @IsInt()
  department_id: number;
}