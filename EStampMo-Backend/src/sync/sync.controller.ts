import { Body, Controller, Get, ParseIntPipe, Post, Query } from '@nestjs/common';
import { SyncService } from './sync.service';
import { SyncStampingRecord } from './types/stamping-record.types';

@Controller('sync')
export class SyncController {
  constructor(private readonly syncService: SyncService) {}

  @Get('events')
  getEvents(@Query("academicPeriodId", ParseIntPipe) academicPeriodId: number) {
    return this.syncService.getEvents(academicPeriodId);
  }

  @Get("flag-ceremony")
  getFlagCeremonies(@Query("academicPeriodId", ParseIntPipe) academicPeriodId: number) {
    return this.syncService.getFlagCeremony(academicPeriodId);
  }

  @Get('students')
  getScannerData() {
    return this.syncService.getStudents();
  }

  @Post('stamping-records')
  syncStampingRecords(@Body() records: SyncStampingRecord[]) {
    return this.syncService.syncStampingRecords(records);
  }
}
