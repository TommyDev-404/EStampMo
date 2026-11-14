import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class LoginDto {
  @IsString()
  @IsNotEmpty()
  studentId: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}

export class OfficerLoginDto {
  @IsInt()
  @Min(1)
  departmentId: number;

  @IsString()
  @IsNotEmpty()
  student_id: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}