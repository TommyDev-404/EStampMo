import { IsEnum, IsOptional, IsString } from "class-validator";

export enum EventStatus {
   ALL = "all",
   UPCOMING = "upcoming",
   CURRENT = "current",
   COMPLETED = "completed",
}
 
export class GetEventsQueryDto {
  @IsOptional()
  @IsEnum(EventStatus)
  status: EventStatus = EventStatus.ALL;
  
  @IsOptional()
  @IsString()
  search?: string;
}
