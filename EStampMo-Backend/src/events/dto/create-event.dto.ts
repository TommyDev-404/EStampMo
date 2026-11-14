import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString, Matches, Min } from "class-validator";

export class CreateEventDto {
   @IsNumber()
   @IsNotEmpty()
   academic_period_id: number;

   @IsString()
   @IsNotEmpty()
   name: string;

   @IsString()
   @IsNotEmpty()
   location: string;
   
   @IsDateString()
   start_date: string;
   
   @IsDateString()
   end_date: string;

   @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
   start_time: string;
   
   @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
   end_time: string;

   @IsNumber()
   @Min(0)
   fine: number;
   
   @IsOptional()
   @IsString()
   @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
   morning_in?: string | null;
   
   @IsOptional()
   @IsString()
   @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
   morning_out?: string | null;
   
   @IsOptional()
   @IsString()
   @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
   afternoon_in?: string | null;
   
   @IsOptional()
   @IsString()
   @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
   afternoon_out?: string | null;
}