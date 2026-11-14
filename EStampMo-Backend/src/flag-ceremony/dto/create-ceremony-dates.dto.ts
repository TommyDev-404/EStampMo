import {
   ArrayNotEmpty,
   ArrayUnique,
   IsArray,
   IsInt,
   Matches,
 } from "class-validator";
 
 export class CreateCeremonyDatesDto {
   @IsInt()
   academic_period_id: number;
 
   @IsArray()
   @ArrayNotEmpty()
   @ArrayUnique()
   @Matches(/^\d{4}-\d{2}-\d{2}$/, { each: true })
   ceremony_dates: string[];
 }