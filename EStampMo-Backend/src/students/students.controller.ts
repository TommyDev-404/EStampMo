
import { Controller, Get, Param, Query } from '@nestjs/common';
import { StudentsService } from './students.service';
import { GetStudentsDto } from './dto/get-student.dto';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  getStudents(@Query() filters: GetStudentsDto) {
    return this.studentsService.getStudents(filters);
  }

  @Get("dashboard-summary/:studentId")
  getDashboardSummary(
    @Param("studentId") studentId: string,
  ) {
    return this.studentsService.getDashboardSummary(
      studentId,
    );
  }
  
  @Get("flag-ceremony/upcoming/:studentId")
  getUpcomingFlagCeremony(
    @Param("studentId") studentId: string,
  ) {
    return this.studentsService.getUpcomingFlagCeremony(
      studentId,
    );
  }

  @Get("flag-records/:studentId")
  getFlagRaisingRecords(
    @Param("studentId") studentId: string,
  ) {
    return this.studentsService.getFlagRaisingRecords(
      studentId,
    );
  }

  @Get("event-records/:studentId")
  getEventRecords(
    @Param("studentId") studentId: string,
  ) {
    return this.studentsService.getStudentEventRecords(
      studentId,
    );
  }
}
