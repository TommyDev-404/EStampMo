
import { Module } from '@nestjs/common';
import { ScheduleModule } from "@nestjs/schedule";
import { AuthModule } from './auth/auth.module';
import { FaceRecognitionModule } from './face-recognition/face-recognition.module';
import { SyncModule } from './sync/sync.module';
import { EventsModule } from './events/events.module';
import { FlagCeremonyModule } from './flag-ceremony/flag-ceremony.module';
import { StudentsModule } from './students/students.module';
import { FinesModule } from './fines/fines.module';
import { SsgOfficersModule } from './ssg-officers/ssg-officers.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    AuthModule,
    FaceRecognitionModule,
    SyncModule,
    EventsModule,
    FlagCeremonyModule,
    StudentsModule,
    FinesModule,
    SsgOfficersModule
  ]
})
   
export class AppModule {}