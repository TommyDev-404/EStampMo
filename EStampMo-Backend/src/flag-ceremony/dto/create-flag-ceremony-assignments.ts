
import {
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsEnum,
  IsInt,
  IsPositive,
} from "class-validator";

export enum FlagCeremonyFrequency {
  WEEKLY = "WEEKLY",
  MONTHLY = "MONTHLY",
}

export class CreateFlagCeremonyAssignmentDto {
  @IsInt()
  @IsPositive()
  academic_period_id: number;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayUnique()
  @IsInt({ each: true })
  @IsPositive({ each: true })
  section_ids: number[];

  @IsEnum(FlagCeremonyFrequency)
  frequency: FlagCeremonyFrequency;
}
