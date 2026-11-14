import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from "@nestjs/common";
import { FlagCeremonyService } from "./flag-ceremony.service";
import { CreateCeremonyDatesDto } from "./dto/create-ceremony-dates.dto";
import { CreateFlagCeremonyAssignmentDto } from "./dto/create-flag-ceremony-assignments";

@Controller("flag-ceremony")
export class FlagCeremonyController {
  constructor(private readonly flagCeremonyService: FlagCeremonyService) {}

  @Get("summary/:academicPeriodId")
  getSummary(@Param("academicPeriodId", ParseIntPipe) academicPeriodId: number) {
    return this.flagCeremonyService.getSummary(academicPeriodId);
  }

  @Get("dates/:academicPeriodId")
  getCeremonyDates(@Param("academicPeriodId", ParseIntPipe) academicPeriodId: number) {
    return this.flagCeremonyService.getCeremonyDates(academicPeriodId);
  }

  @Get("assignments/:academicPeriodId")
  getAssignments(@Param("academicPeriodId", ParseIntPipe) academicPeriodId: number, @Query("frequency") frequency: "WEEKLY" | "MONTHLY") {
    return this.flagCeremonyService.getAssignments(academicPeriodId, frequency);
  }

  @Get("available-courses/:academicPeriodId")
  getAvailableCourses(@Param("academicPeriodId", ParseIntPipe) academicPeriodId: number, @Query("yearLevel", ParseIntPipe) yearLevel: number) {
    return this.flagCeremonyService.getAvailableCourses(academicPeriodId, yearLevel);
  }

  @Get("available-sections/:academicPeriodId/:courseId")
  getAvailableSections(
    @Param("academicPeriodId", ParseIntPipe) academicPeriodId: number,
    @Param("courseId", ParseIntPipe) courseId: number,
    @Query("yearLevel", ParseIntPipe) yearLevel: number,
  ) {
    return this.flagCeremonyService.getAvailableSections(academicPeriodId, courseId, yearLevel);
  }
  @Get("all-courses")
  getAllCourses(@Query("yearLevel", ParseIntPipe) yearLevel: number) {
    return this.flagCeremonyService.getAllCourses(yearLevel);
  }

  @Get("all-sections/:courseId")
  getAllSections(
    @Param("courseId", ParseIntPipe) courseId: number,
    @Query("yearLevel", ParseIntPipe) yearLevel: number,
  ) {
    return this.flagCeremonyService.getAllSections(courseId, yearLevel);
  }

  @Put("dates")
  toggleCeremonyDates(@Body() dto: CreateCeremonyDatesDto) {
    return this.flagCeremonyService.toggleCeremonyDates(dto);
  }

  @Post("assignments/create")
  createSectionAssignments(@Body() dto: CreateFlagCeremonyAssignmentDto) {
    return this.flagCeremonyService.createSectionAssignments(dto);
  }

  @Put("assignments/update-frequency/:academicPeriodId/:sectionId")
  updateSectionAssignmentsFrequency(
    @Param("academicPeriodId", ParseIntPipe) academicPeriodId: number,
    @Param("sectionId", ParseIntPipe) sectionId: number,
    @Query("frequency") frequency: "WEEKLY" | "MONTHLY",
  ) {
    return this.flagCeremonyService.updateSectionAssignmentsFrequency(academicPeriodId, sectionId, frequency);
  }

  @Delete("assignments/remove/:academicPeriodId/:sectionId")
  removeAssignment(
    @Param("academicPeriodId", ParseIntPipe) academicPeriodId: number,
    @Param("sectionId", ParseIntPipe) sectionId: number,
    @Query("frequency") frequency: "WEEKLY" | "MONTHLY",
  ) {
    return this.flagCeremonyService.removeCourseAssignments(academicPeriodId, sectionId, frequency);
  }
}